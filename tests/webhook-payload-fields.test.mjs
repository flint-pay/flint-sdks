import test from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
  rmSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { createHmac } from "node:crypto";
import { pathToFileURL } from "node:url";
import { applyRetainedReplies } from "../spec/profiles/retained-replies.mjs";

const sourceRoot = resolve(import.meta.dirname, "..");
const root = resolve(process.env.FLINT_SDK_TEST_ROOT ?? sourceRoot);
const exec = promisify(execFile);
const api = JSON.parse(
  readFileSync(join(sourceRoot, "spec/openapi.json"), "utf8"),
);
applyRetainedReplies(api);
const pascal = (value) =>
  value
    .split(/[._]/)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join("");
const cases = Object.entries(
  api["x-flint-webhooks"].event_payload_schemas,
).flatMap(([event, payload]) => {
  const object = payload.properties.object;
  const omitted = object["x-flint-webhook-omitted-fields"] ?? [];
  if (!omitted.length) return [];
  const component = object.allOf[0].$ref.split("/").at(-1);
  const resource = component.startsWith("Webhook")
    ? component.slice("Webhook".length)
    : component;
  const getFields = omitted.filter((key) =>
    Object.hasOwn(api.components.schemas[resource].properties, key),
  );
  return [
    {
      event: pascal(event),
      resource,
      omitted,
      getFields,
      previous: Boolean(payload.properties.previous_attributes),
    },
  ];
});
assert.ok(
  cases.length > 0,
  "the pinned contract must include webhook omissions",
);

test("TypeScript webhook snapshots and previous attributes exclude GET-only fields", async () => {
  mkdirSync(join(root, ".context"), { recursive: true });
  const directory = mkdtempSync(join(root, ".context/webhook-fields-"));
  try {
    const fixture = join(directory, "consumer.mts");
    const imports = [
      ...new Set([
        ...cases.flatMap(({ event, resource }) => [event + "Event", resource]),
        "OrderUpdatedEvent",
        "OrderPartiallyRefundedEvent",
        "OrderRefundedEvent",
        "CustomerUpdatedEvent",
        "DeliverySelectionOrder",
        "Order",
        "OrderHandoverCarryOut",
        "OrderHandoverPickup",
      ]),
    ];
    const checks = cases.map(
      ({ event, resource, omitted, getFields, previous }, index) => {
        const keys = omitted.map(JSON.stringify).join(" | ");
        const getKeys = getFields.map(JSON.stringify).join(" | ");
        return `type Data${index} = NonNullable<${event}Event["data"]>;
type Object${index} = NonNullable<Data${index}["object"]>;
type Snapshot${index} = Assert<Missing<Object${index}, ${keys}>>;
${getKeys ? `type GET${index} = Assert<${getKeys} extends DeclaredKeys<${resource}> ? true : false>;` : ""}
${previous ? `type Previous${index} = Assert<Missing<NonNullable<Data${index}["previous_attributes"]>, ${keys}>>;` : ""}`;
      },
    );
    writeFileSync(
      fixture,
      `import type { ${imports.join(", ")} } from "../../node/index.js";
type Assert<T extends true> = T;
// Envelopes permit future keys. Inspect the explicitly declared resource fields.
type Declared<T> = { [K in keyof T as string extends K ? never : number extends K ? never : K]: T[K] };
type DeclaredKeys<T> = T extends unknown ? keyof Declared<T> : never;
type Missing<T, K extends PropertyKey> = Extract<K, DeclaredKeys<T>> extends never ? true : false;
${checks.join("\n")}
${["OrderUpdatedEvent", "OrderPartiallyRefundedEvent", "OrderRefundedEvent"]
  .map(
    (name, index) => `declare const priorOrder${index}: ${name};
const priorAmount${index}: string | null | undefined = priorOrder${index}.data.previous_attributes?.line_items?.[0]?.total_money?.amount;
// @ts-expect-error Supplied prior exact amounts remain strings.
const wrongAmount${index}: number = priorOrder${index}.data.previous_attributes?.line_items?.[0]?.total_money?.amount;`,
  )
  .join("\n")}
declare const priorCustomer: CustomerUpdatedEvent;
const priorLegalName: string | null | undefined = priorCustomer.data.previous_attributes?.tax_identity?.legal_name;
declare const order: Order;
declare const selectedOrder: DeliverySelectionOrder;
const selectedOrderLocation: string | undefined = selectedOrder.handover?.location_id;
const h = order.handover;
if (h) {
  const location: string = h.location_id;
  if (h.type === "pickup") {
    const start: string | undefined = h.window_start_at;
    const end: string | undefined = h.window_end_at;
    const timezone: string | undefined = h.timezone;
    const pickup: OrderHandoverPickup = { ...h, type: h.type };
  }
  if (h.type === "carry_out") {
    const carryOut: OrderHandoverCarryOut = { ...h, type: h.type };
  }
}
declare const intent: NonNullable<NonNullable<PaymentIntentCanceledEvent["data"]>["object"]>;
const status: string = intent.status;
`,
    );
    await exec(
      process.execPath,
      [
        join(
          sourceRoot,
          ".tools/sdk-generator/node_modules/typescript/bin/tsc",
        ),
        "--strict",
        "--noEmit",
        "--skipLibCheck",
        "--target",
        "ES2022",
        "--module",
        "NodeNext",
        "--moduleResolution",
        "NodeNext",
        fixture,
      ],
      { cwd: root, timeout: 120000 },
    );
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("PHP webhook models exclude GET-only getters while GET models keep them", async () => {
  const script = String.raw`
require 'php/src/autoload.php';
$cases = json_decode($argv[1], true, 512, JSON_THROW_ON_ERROR);
foreach ($cases as $case) {
    $merchantData = 'Flint\\' . $case['event'] . 'MerchantEventData';
    $data = class_exists($merchantData) ? $merchantData : 'Flint\\' . $case['event'] . 'EventData';
    $method = new \ReflectionMethod($data, 'getObject');
    $object = $method->getReturnType()->getName();
    foreach ($case['omitted'] as $field) {
        $getter = 'get' . str_replace('_', '', ucwords($field, '_'));
        if (method_exists($object, $getter)) throw new \RuntimeException($object . ' advertises ' . $getter);
        if (in_array($field, $case['getFields'], true) && !method_exists('Flint\\' . $case['resource'], $getter)) {
            throw new \RuntimeException($case['resource'] . ' lost ' . $getter);
        }
    }
}
echo 'ok';
`;
  const { stdout } = await exec("php", ["-r", script, JSON.stringify(cases)], {
    cwd: root,
    timeout: 30000,
  });
  assert.equal(stdout, "ok");
});

// Exercise the public verifier with signed catalog examples. These are public,
// synthetic contract samples; captured staging deliveries stay outside the repo.
// Keep every prior array item partial, including arrays nested inside line items.
function partialArrayItems(value) {
  if (Array.isArray(value))
    return value.map((item) =>
      item && typeof item === "object" && !Array.isArray(item)
        ? Object.fromEntries(
            Object.entries(item)
              .filter(
                ([key, child], index) =>
                  key !== "purchased_gift_cards" &&
                  (index === 0 || Array.isArray(child)),
              )
              .map(([key, child]) => [key, partialArrayItems(child)]),
          )
        : partialArrayItems(item),
    );
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [
        key,
        partialArrayItems(child),
      ]),
    );
  return value;
}
const retainedCreatedFields = {
  "order.created": ["is_on_payment_terms", "has_unshipped_quantity", "placed_on_account_at"],
  "customer.created": ["on_account"],
};

const webhookSamples = Object.entries(api.webhooks).flatMap(
  ([event, webhook]) => {
    const examples =
      webhook.post.requestBody.content["application/json"].examples;
    assert.ok(Object.keys(examples).length, event + " has no catalog example");
    const hasPrevious = Boolean(
      api["x-flint-webhooks"].event_payload_schemas[event]?.properties
        .previous_attributes,
    );
    return Object.entries(examples).flatMap(([audience, example]) => {
      const sample = example.value;
      const variants = hasPrevious
        ? [
            undefined,
            {},
            sample.data.object,
            partialArrayItems(sample.data.object),
            ...(sample.data.object.line_items?.length
              ? [
                  {
                    line_items: sample.data.object.line_items.map((item) => {
                      const prior = structuredClone(item);
                      delete prior.purchased_gift_cards;
                      return prior;
                    }),
                  },
                ]
              : []),
            Object.fromEntries(
              Object.keys(sample.data.object).map((key) => [key, null]),
            ),
          ]
        : [undefined];
      const snapshots = variants.map((previous) => ({ previous, omitted: [] }));
      const fields = retainedCreatedFields[event] ?? (event.startsWith("refund.") ? ["origin"] : []);
      const omitted = fields.filter((field) => Object.hasOwn(sample.data.object, field));
      if (omitted.length) snapshots.push({ previous: undefined, omitted });
      return snapshots.map(({ previous, omitted }, index) => {
        const eventBody = structuredClone(sample);
        delete eventBody.data.previous_attributes;
        if (previous !== undefined)
          eventBody.data.previous_attributes = previous;
        const object = eventBody.data.object;
        for (const field of omitted) delete object[field];
        if (event === "order.created" && omitted.length) {
          object.handover = { location_id: "loc_01KEZF7C00CMHRRYA3MV996JB2" };
          for (const line of object.line_items) delete line.digital_delivery_url;
        }
        const body = JSON.stringify(eventBody);
        const id = "msg_catalog_fixture";
        const timestamp = "1700000000";
        return {
          label: `${event}/${audience}/${omitted.length ? "retained" : index}`,
          body,
          headers: {
            "webhook-id": id,
            "webhook-timestamp": timestamp,
            "webhook-signature":
              "v1," +
              createHmac("sha256", Buffer.alloc(32, 7))
                .update(`${id}.${timestamp}.${body}`)
                .digest("base64"),
          },
        };
      });
    });
  },
);
for (const event of Object.keys(retainedCreatedFields)) {
  assert.ok(
    webhookSamples.some((sample) => sample.label === `${event}/merchant/retained`),
    event + " must cover retained payloads",
  );
}
for (const event of [
  "order.updated",
  "order.partially_refunded",
  "order.refunded",
]) {
  assert.ok(
    webhookSamples.some((sample) => {
      if (!sample.label.startsWith(event + "/")) return false;
      const data = JSON.parse(sample.body).data;
      return (
        data.previous_attributes?.line_items?.length > 0 &&
        data.previous_attributes.line_items.every(
          (item) => !Object.hasOwn(item, "purchased_gift_cards"),
        ) &&
        data.object.line_items.every((item) =>
          Object.hasOwn(item, "purchased_gift_cards"),
        )
      );
    }),
    event + " must cover previous line items without purchased_gift_cards",
  );
}
const catalogSecret = "whsec_" + Buffer.alloc(32, 7).toString("base64");

test("Node async verifier recognizes every catalog event with previous attributes", async () => {
  const { verifyWebhookAsync } = await import(
    pathToFileURL(join(root, "node/webhooks.js"))
  );
  const failures = [];
  for (const sample of webhookSamples) {
    try {
      const verified = await verifyWebhookAsync(
        Buffer.from(sample.body),
        sample.headers,
        {
          secrets: catalogSecret,
          nowSeconds: 1700000000,
          baseUrl: "https://api.example.invalid",
        },
      );
      assert.equal(verified.known, true, sample.label + ": " + verified.reason);
      const prior = JSON.parse(sample.body).data.previous_attributes;
      for (const [index, line] of (prior?.line_items ?? []).entries()) {
        const amount = line.total_money?.amount;
        if (amount !== undefined && amount !== null)
          assert.equal(
            verified.event.data.previous_attributes.line_items[index]
              .total_money.amount,
            String(amount),
            sample.label + ": previous line-item money",
          );
      }
    } catch (error) {
      failures.push(sample.label + ": " + error.message);
    }
  }
  assert.deepEqual(failures, []);
});

test("PHP delivery verifier recognizes every catalog event with previous attributes", async () => {
  mkdirSync(join(root, ".context"), { recursive: true });
  const directory = mkdtempSync(join(root, ".context/webhook-catalog-"));
  try {
    const samples = join(directory, "samples.json");
    writeFileSync(samples, JSON.stringify(webhookSamples));
    const script = String.raw`
require 'php/src/autoload.php';
foreach ([\Flint\OrderUpdatedMerchantEventDataPreviousAttributes::class, \Flint\OrderPartiallyRefundedMerchantEventDataPreviousAttributes::class, \Flint\OrderRefundedMerchantEventDataPreviousAttributes::class] as $class) {
    $previous = new $class(['line_items' => [(object) ['total_money' => (object) ['amount' => '9007199254740993']]]]);
    $money = $previous->getLineItems()[0]->getTotalMoney();
    if (!$money instanceof \Flint\MoneyValuePreviousAttributes || $money->getAmount() !== '9007199254740993' || !$money->hasAmount() || $money->hasCurrency() || $money->getCurrency() !== null)
        throw new \RuntimeException($class . ': nested partial money must retain its model and field presence');
}

$previousCustomer = new \Flint\CustomerUpdatedMerchantEventDataPreviousAttributes(['tax_identity' => (object) ['legal_name' => 'Before']]);
$identity = $previousCustomer->getTaxIdentity();
if (!$identity instanceof \Flint\TaxIdentityPreviousAttributes || $identity->getLegalName() !== 'Before' || $identity->hasTaxIds())
    throw new \RuntimeException('already-nullable previous tax identity lost its model or presence');
$cases = json_decode(file_get_contents($argv[1]), true, 512, JSON_THROW_ON_ERROR);
foreach ($cases as $case) {
    try {
    $verified = \Flint\Webhooks::verifyDelivery($case['body'], $case['headers'], [
        'secrets' => $argv[2], 'now_seconds' => 1700000000,
        'base_url' => 'https://api.example.invalid',
    ]);
    } catch (\Throwable $error) {
        throw new \RuntimeException($case['label'] . ': ' . $error->getMessage(), 0, $error);
    }
    if (!$verified['known']) throw new \RuntimeException($case['label'] . ': ' . $verified['reason']);
    $raw = json_decode($case['body'], true, 512, JSON_THROW_ON_ERROR);
    $event = json_decode(json_encode($verified['event'], JSON_THROW_ON_ERROR), true, 512, JSON_THROW_ON_ERROR);
    foreach ($raw['data']['previous_attributes']['line_items'] ?? [] as $index => $line) {
        $amount = $line['total_money']['amount'] ?? null;
        if ($amount !== null && $event['data']['previous_attributes']['line_items'][$index]['total_money']['amount'] !== (string) $amount)
            throw new \RuntimeException($case['label'] . ': previous line-item money was not normalized');
    }
}
echo count($cases);
`;
    const { stdout } = await exec(
      "php",
      ["-r", script, samples, catalogSecret],
      {
        cwd: root,
        timeout: 120000,
      },
    );
    assert.equal(Number(stdout), webhookSamples.length);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
