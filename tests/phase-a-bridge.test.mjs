import assert from "node:assert/strict";
import { execFile, execFileSync } from "node:child_process";
import { createHmac } from "node:crypto";
import { readFileSync, readdirSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";
import { promisify } from "node:util";

const source = resolve(import.meta.dirname, "..");
const root = resolve(process.env.FLINT_SDK_TEST_ROOT ?? source);
const api = JSON.parse(readFileSync(join(source, "spec/openapi.json"), "utf8"));
const exec = promisify(execFile);
const priorApi = JSON.parse(execFileSync("git", ["show", "v8.0.0-beta.16:spec/openapi.json"], {
  cwd: source, maxBuffer: 64 * 1024 * 1024,
}));
const money = { amount: 100, currency: "USD" };
const at = "2026-11-20T00:00:00Z";
const example = (route, method, status, name = "default", contract = api) => {
  const content = contract.paths[route][method].responses[status].content["application/json"];
  return structuredClone(content.example ?? content.examples[name].value);
};
const heldBranches = JSON.parse(readFileSync(join(source, "tests/fixtures/phase-a-held-responses.json"), "utf8"));
const heldCases = heldBranches.flatMap(({ pr, cases }) => cases.map((fixture) => ({ ...fixture, pr })));

function applyFixtureEdits(value, edits) {
  const result = structuredClone(value);
  for (const { path, ...edit } of edits) {
    const parent = path.slice(0, -1).reduce((current, key) => current[key], result);
    const key = path.at(-1);
    if (Object.hasOwn(edit, "value")) parent[key] = edit.value;
    else delete parent[key];
  }
  return result;
}

function changeOrder(order, final) {
  for (const line of order.line_items) {
    assert.ok(line.refundable?.gross_money, "the order fixture needs a refundable line");
    if (final) {
      line.refundable.subtotal_money = line.refundable.gross_money;
      delete line.refundable.gross_money;
    }
  }
  order.pricing_amounts[final ? "late_fee_money" : "invoice_late_fee_money"] = money;
  order.gift_cards = [{
    gift_card_id: "gc_01KEZF7C00RT1618WYBM1Y94CG", available_money: money,
    last4: "1234", requires_authorization: false,
    ...(final ? { status: null } : { is_frozen: false }),
  }];
  if (final) {
    delete order.buyer_actions;
    delete order.available_store_credit;
    order.billing_contact = { name: null, address: null };
    order.settlement_amounts.remaining_refundable_money = money;
  } else {
    order.checkout_billing_contact = { name: "Fixture Buyer", address: null };
    order.settlement_amounts.exchange_refundable_money = money;
  }
  return order;
}

function changeSubscription(subscription, final) {
  subscription.billing_hold = final
    ? { reason: "configuration", started_at: at }
    : { reason: "configuration", detected_at: at, retry_at: at };
  if (final) {
    delete subscription.has_replacement_renewal_card;
    delete subscription.payment_link_id;
  }
  return subscription;
}

function paymentList(final) {
  const result = example("/v1/payment-intents", "get", "200");
  assert.ok(result.data.length);
  result.data[0].failed_attempts = [{
    payment_attempt_id: "payatt_fixture",
    created_at: at,
    ...(final
      ? { failure_code: "card_declined", card: { brand: "visa", last4: "4242", country: "US", funding: "credit" } }
      : { decline_code: "card_declined", card_brand: "visa", card_last4: "4242", card_country: "US" }),
  }];
  return result;
}

const resources = [
  {
    path: "/v1/orders", method: "POST", status: 201, namespace: "orders", operation: "create",
    params: [{ line_items: [{ type: "custom", name: "Fixture", quantity: 1, unit_price_money: money, fulfillment: { requirement: "none" } }] }],
    update: (body, final) => changeOrder(body.data, final),
    oldPath: ["line_items", 0, "refundable", "gross_money"],
    newPath: ["line_items", 0, "refundable", "subtotal_money"],
  },
  {
    path: "/v1/orders/{order_id}", method: "GET", status: 200, namespace: "orders", operation: "get",
    params: ["ord_01KEZF7C00S15P533R1113J75Y"],
    update: (body, final) => changeOrder(body.data, final),
    oldPath: ["line_items", 0, "refundable", "gross_money"],
    newPath: ["line_items", 0, "refundable", "subtotal_money"],
  },
  {
    path: "/v1/subscriptions/{subscription_id}", method: "GET", status: 200, namespace: "subscriptions", operation: "get",
    params: ["sub_01KEZF7C00BVRE8YDBXQB74BBM"],
    update: (body, final) => changeSubscription(body.data, final),
    oldPath: ["billing_hold", "detected_at"],
    newPath: ["billing_hold", "started_at"],
  },
  {
    path: "/v1/payment-intents", method: "GET", status: 200, namespace: "paymentIntents", operation: "list",
    params: [],
    oldPath: ["data", 0, "failed_attempts", 0, "decline_code"],
    newPath: ["data", 0, "failed_attempts", 0, "failure_code"],
  },
  {
    path: "/v1/webhook-endpoints/{webhook_endpoint_id}/test-events", method: "POST", status: 201,
    namespace: "webhookEndpoints", operation: "createTestEvent",
    params: ["whep_01KEZF7C006FXYTAJRZCGCBJTN", { event_type: "order.created" }],
    update: (body, final) => {
      body.data = { webhook_event_id: body.data.webhook_event_id,
        ...(final ? {} : { delivery_method: "listener_stream" }),
      };
    },
    oldPath: ["delivery_method"],
    newPath: ["webhook_event_id"],
    presentInBoth: true,
  },
];

const calls = [false, true].flatMap((final) => resources.map((route) => {
  let reply;
  const { method, status } = route;
  const params = [...route.params];
  let index = 0;
  let path = route.path.replace(/\{[^}]+\}/g, () => params[index++]);
  if (route.operation === "list") {
    const key = final ? "failure_code" : "decline_code";
    params.push({ [key]: "generic_decline" });
    path += `?${key}=generic_decline`;
    reply = paymentList(final);
  } else {
    reply = example(route.path, method.toLowerCase(), status);
    route.update(reply, final);
  }
  const key = method === "POST" ? `phase-a-${route.namespace}-${final ? "final" : "today"}` : null;
  if (!final && route.operation === "create") {
    // This cached order predates the order terms and loyalty projections.
    delete reply.data.has_unshipped_quantity;
    delete reply.data.loyalty;
    delete reply.data.placed_on_account_at;
    for (const line of reply.data.line_items) delete line.digital_delivery_url;
  }
  return { ...route, path, reply, params, key, present: final ? route.newPath : route.oldPath,
    absent: final ? route.oldPath : (route.presentInBoth ? null : route.newPath) };
}));

const priorExample = (path, method, status, name) => example(path, method, status, name, priorApi);
const payPath = "/v1/orders/{order_id}/pay";
const cancelPath = "/v1/orders/{order_id}/payment-attempts/{order_payment_attempt_id}/cancel";
const orderPath = "/v1/orders/{order_id}";
const checkoutOrderId = "ord_01KEZF7C00JBKMARG3P06Z224B";
const attemptId = "opat_01ARZ3NDEKTSV4RRFFQ69G5FAV";

for (const handoverType of [undefined, "carry_out", "pickup"]) {
  const reply = priorExample(payPath, "post", 200);
  const handover = { location_id: "loc_01KEZF7C00CMHRRYA3MV996JB2",
    ...(handoverType ? { type: handoverType } : {}),
    ...(handoverType === "pickup" ? { timezone: "UTC", window_start_at: at, window_end_at: "2026-11-20T01:00:00Z" } : {}),
  };
  reply.data.order.handover = handover;
  calls.push({
    path: payPath.replace("{order_id}", checkoutOrderId), namespace: "orders", operation: "pay",
    params: [checkoutOrderId, api.paths[payPath].post.requestBody.content["application/json"].examples.pay.value],
    present: ["order", "handover", handoverType ? "type" : "location_id"], status: 200,
    method: "POST", key: `retained-pay-handover-${handoverType ?? "legacy"}`, reply, handover,
  });
}

const invalidHandover = example(orderPath, "get", 200);
invalidHandover.data.handover = { type: "carry_out" };
calls.push({
  path: orderPath.replace("{order_id}", checkoutOrderId), namespace: "orders", operation: "get",
  params: [checkoutOrderId], status: 200, method: "GET", reply: invalidHandover, invalid: true,
});

function checkoutOrderShape(body, final) {
  const order = body.data.order ?? body.data;
  const fulfillment = priorExample("/v1/fulfillments/{fulfillment_id}", "get", 200).data;
  order.fulfillments = [{ ...fulfillment, order_id: checkoutOrderId, line_items: [
    { bundle_component_id: null, order_id: checkoutOrderId, order_line_item_id: order.line_items[0].order_line_item_id,
      quantity: 1, refunded_quantity: 0 },
  ] }];
  order.charges = [{ order_charge_id: "och_01KEZF7C00JBKMARG3P06Z224B", order_id: checkoutOrderId,
    name: "Fixture charge", type: "service_fee", created_at: at, updated_at: at,
    applied_money: money, refundable_money: money, refunded_money: { ...money, amount: 0 },
    tax_money: { ...money, amount: 0 }, total_money: money,
  }];
  if (final) {
    for (const line of order.line_items) delete line.refundable;
    delete order.fulfillments[0].line_items[0].refunded_quantity;
    delete order.charges[0].refundable_money;
  }
  return body;
}

for (const final of [false, true]) {
  for (const [path, method, operation, extraParams] of [
    [orderPath, "GET", "get", []],
    [payPath, "POST", "pay", [api.paths[payPath].post.requestBody.content["application/json"].examples.pay.value]],
    [cancelPath, "POST", "cancelPaymentAttempt", [attemptId, { cancellation_reason: "abandoned" }]],
  ]) {
    const params = [checkoutOrderId, ...extraParams];
    let index = 0;
    calls.push({
      path: path.replace(/\{[^}]+\}/g, () => params[index++]), method, operation, params, status: 200,
      namespace: "orders", auth: "checkoutToken", key: method === "POST" ? `retained-${operation}-${final}` : null,
      reply: checkoutOrderShape(priorExample(path, method.toLowerCase(), 200, "checkout"), final),
      present: method === "GET" ? ["order_id"] : ["order", "order_id"],
      absent: final ? (method === "GET" ? [] : ["order"]).concat(["line_items", 0, "refundable"]) : null,
    });
  }
}

for (const [path, status, namespace, operation, auth, present] of [
  ["/v1/invoices", 201, "invoices", "create", "apiKey", ["invoice_id"]],
  ["/v1/checkout-sessions", 200, "checkoutSessions", "create", "apiKey", ["checkout_session_id"]],
  ["/v1/me/checkout-sessions", 200, "me", "createCheckoutSession", "customerToken", ["checkout_session_id"]],
]) {
  const content = api.paths[path].post.requestBody.content["application/json"];
  calls.push({ path, namespace, operation, auth, present, status, method: "POST",
    params: [content.example ?? content.examples.default.value],
    key: `historic-${namespace}`, reply: priorExample(path, "post", status),
  });
}
for (const [path, namespace, keyName] of [
  ["/v1/refunds/{refund_id}", "refunds", "refund_id"],
  ["/v1/payment-intents/{payment_intent_id}", "paymentIntents", "payment_intent_id"],
]) {
  const reply = priorExample(path, "get", 200, "expanded");
  const id = reply.data[keyName];
  calls.push({
    path: path.replace(/\{[^}]+\}/, id) + "?expand=order", namespace, operation: "get",
    params: [id, { expand: ["order"] }], present: ["order", "order_id"],
    status: 200, method: "GET", reply,
  });
}

const invalidOrder = example(orderPath, "get", 200);
delete invalidOrder.data.order_id;
calls.push({ ...calls.find(({ operation, auth }) => operation === "get" && auth === "checkoutToken"),
  reply: invalidOrder, invalid: true,
});

const readPath = (obj, path) => path.reduce((parent, key) => parent?.[key], obj);

test("Node and PHP decode both REST generations and replay replies by the original key", async (t) => {
  const writes = new Map();
  const served = [];
  const failures = [];
  let current;
  const server = createServer(async (req, res) => {
    const call = current;
    const expectedKey = call?.key ?? undefined;
    if (!call || call.path !== req.url || call.method !== req.method ||
        expectedKey !== req.headers["idempotency-key"]) {
      failures.push(`${req.method} ${req.url}`);
      res.writeHead(404).end();
      return;
    }
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const raw = Buffer.concat(chunks).toString();
    let replayed = false;
    if (call.key) {
      const saved = writes.get(call.key);
      if (saved !== undefined && raw !== saved) {
        failures.push("A replay changed the request body");
        res.writeHead(409).end();
        return;
      }
      replayed = saved !== undefined;
      writes.set(call.key, raw);
    }
    served.push({ path: call.path, replayed });
    res.writeHead(call.status, {
      "content-type": "application/json",
      "flint-version": "2026-12-14",
      ...(replayed ? { "idempotency-replayed": "true" } : {}),
    }).end(JSON.stringify(call.reply));
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  t.after(() => { server.closeAllConnections(); server.close(); });
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  const { Client } = await import(pathToFileURL(join(root, "node/index.js")));
  const dir = mkdtempSync(join(tmpdir(), "flint-bridge-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const callFile = join(dir, "calls.json");
  for (const call of calls) {
    current = call;
    const client = new Client({ baseUrl, [call.auth ?? "apiKey"]: "fixture-key", allowInsecureHttp: true });
    try {
      const args = [...call.params, ...(call.key ? [{ idempotencyKey: call.key }] : [])];
      for (let i = 0; i < (call.key ? 2 : 1); i++) {
        const result = client[call.namespace][call.operation](...args);
        if (call.invalid) {
          await assert.rejects(result, { name: "UnexpectedResponseError", code: "schema_mismatch" });
          continue;
        }
        const decoded = await result.catch((error) => {
          throw new Error(`${call.method} ${call.path}: ${error.message}`, { cause: error });
        });
        assert.notEqual(readPath(decoded, call.present), undefined, call.present.join("."));
        if (call.absent) assert.equal(readPath(decoded, call.absent), undefined, call.absent.join("."));
        if (call.handover) assert.deepEqual({ ...decoded.order.handover }, call.handover);
      }
    } finally {
      await client.close();
    }
  }

  const php = String.raw`
require 'php/src/autoload.php';
$call = json_decode(file_get_contents($argv[2]), true, 512, JSON_THROW_ON_ERROR);
$options = ['baseUrl' => $argv[1], 'allowInsecureHttp' => true, ($call['auth'] ?? 'apiKey') => 'fixture-key'];
$client = new \Flint\Client(new \Flint\ClientOptions(...$options));
$args = $call['params'];
if ($call['key']) $args[] = new \Flint\RequestOptions(idempotencyKey: $call['key']);
for ($i = 0; $i < ($call['key'] ? 2 : 1); $i++) {
    try {
        $value = $client->{$call['namespace']}->{$call['operation']}(...$args);
        if (!empty($call['invalid'])) throw new \RuntimeException('Accepted an order without its ID');
    } catch (\Flint\Errors\UnexpectedResponseError $error) {
        if (empty($call['invalid']) || $error->code !== 'schema_mismatch') throw $error;
        continue;
    }
    if (!empty($call['handover'])) {
        $expected = $call['handover'];
        $handover = $value->getOrder()->getHandover();
        if (!$handover instanceof \Flint\OrderHandoverReply || $handover->getLocationId() !== $expected['location_id'] ||
            $handover->getType() !== ($expected['type'] ?? null) || $handover->getTimezone() !== ($expected['timezone'] ?? null) ||
            $handover->getWindowStartAt() !== ($expected['window_start_at'] ?? null) ||
            $handover->getWindowEndAt() !== ($expected['window_end_at'] ?? null)) {
            throw new \RuntimeException('Unexpected typed handover in ' . $call['key']);
        }
    }
    $data = json_decode(json_encode($value, JSON_THROW_ON_ERROR), true, 512, JSON_THROW_ON_ERROR);
    $read = function ($path) use ($data) {
        $current = $data;
        foreach ($path as $field) $current = $current[$field] ?? null;
        return $current;
    };
    if ($read($call['present']) === null || (!empty($call['absent']) && $read($call['absent']) !== null)) {
        throw new \RuntimeException('Unexpected reply field at ' . implode('.', $call['present']));
    }
}
$client->close();
`;
  writes.clear();
  for (const call of calls) {
    current = call;
    writeFileSync(callFile, JSON.stringify(call));
    await exec("php", ["-r", php, baseUrl, callFile], { cwd: root, timeout: 30000 }).catch((error) => {
      throw new Error(`${call.method} ${call.path}: ${error.stderr ?? error.message}`, { cause: error });
    });
  }
  assert.deepEqual(failures, []);
  assert.equal(served.filter(({ replayed }) => replayed).length, calls.filter(({ key }) => key).length * 2);
});

test("both response codecs accept examples from the held Flint server PRs", async (t) => {
  const operations = new Map();
  for (const [path, methods] of Object.entries(api.paths)) {
    for (const [method, operation] of Object.entries(methods)) {
      if (operation.operationId) operations.set(operation.operationId, { path, method });
    }
  }
  const pairs = heldCases.filter(({ operation }) => operation).flatMap((fixture) => {
    const { path, method } = operations.get(fixture.operation);
    const original = example(path, method, fixture.status, fixture.example);
    return [original, applyFixtureEdits(original, fixture.edits)].map((reply, index) => ({
      label: `#${fixture.pr} ${fixture.operation}/${fixture.example}/${index === 0 ? "current" : "final"}`,
      operation: fixture.operation, status: fixture.status, reply,
    }));
  });
  const { resource } = await import(pathToFileURL(join(root, "node/descriptors/root.js")));
  const { executeCodec } = await import(pathToFileURL(join(root, "node/runtime.js")));
  const plans = new Map();
  for (const file of readdirSync(join(root, "node/descriptors/resources"))) {
    if (!file.endsWith(".js")) continue;
    const plan = resource(file.slice(0, -3));
    for (const op of plan.operations) plans.set(op.id, { op, definitions: plan.definitions });
  }
  for (const { operation, status, reply, label } of pairs) {
    const { op, definitions } = plans.get(operation);
    assert.doesNotThrow(() => executeCodec(reply, op.responses[status].codec, {
      mode: "response", path: "response", definitions,
    }), label);
  }
  const dir = mkdtempSync(join(tmpdir(), "flint-held-responses-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = join(dir, "pairs.json");
  writeFileSync(file, JSON.stringify(pairs));
  const php = String.raw`
require 'php/src/autoload.php';
$pairs = json_decode(file_get_contents($argv[1]), false, 512, JSON_THROW_ON_ERROR);
$source = new \Flint\Internal\DescriptorSource('php/src/descriptors', true);
foreach ($pairs as $case) {
    try {
        $plan = $source->operation($case->operation)['responses'][$case->status];
        \Flint\Codec::execute($case->reply, $plan['codec'], [
            'mode' => 'response', 'path' => 'response', 'definitions' => $source->definitions(),
        ]);
    } catch (\Throwable $error) {
        throw new \RuntimeException($case->label . ': ' . $error->getMessage(), previous: $error);
    }
}
`;
  await exec("php", ["-r", php, file], { cwd: root, timeout: 30000 });
  t.diagnostic(`${pairs.length} REST responses per SDK`);
});

const changeEvent = {
  order: changeOrder,
  balance_transaction: (object, final) => {
    if (final) for (const fee of object.fee_details ?? []) delete fee.partner_app_id;
  },
  refund: (object, final) => {
    if (object.order) changeOrder(object.order, final);
  },
  subscription: changeSubscription,
  order_edit: (object, final) => {
    if (final) delete object.small_balance_adjustment_money;
    else object.small_balance_adjustment_money = money;
  },
  checkout_session: (object, final) => {
    if (final) {
      delete object.inventory_availability;
      object.problems = [{ code: "out_of_stock", severity: "error", blocks_completion: true }];
    } else {
      object.inventory_availability = { status: "out_of_stock", available_quantity: 0, inventory_routing_source: null };
    }
  },
  payment_method: (object, final) => {
    if (final) delete object.origin;
  },
  payment_intent: (object, final) => {
    if (final && object.risk) delete object.risk.processor_dashboard_url;
  },
  import: () => {},
  merchant: (object, final) => {
    if (final && object.readiness) delete object.readiness.review_blocks_captures;
  },
  ticket: (object, final) => {
    if (final) delete object.payment_link_line_item_key;
  },
  return: (object, final) => {
    for (const line of object.line_items ?? []) {
      if (final) delete line.requested_variant;
      line[final ? "requested_variant_id" : "requested_variant"] = "var_01KEZF7C00PPWVJ2N321V84ASA";
    }
  },
  invoice: (object, final) => {
    if (final) delete object.currently_due_schedule_entry_id;
    if (object.pricing_amounts) {
      object.pricing_amounts[final ? "late_fee_money" : "invoice_late_fee_money"] = money;
    }
  },
  return_resolution: (object, final, type) => {
    if (!final) return;
    if (type === "return_resolution.created") {
      object.status = "proposed";
      delete object.fulfilled_at;
      object.dispute_covered_money = null;
    } else {
      object.dispute_covered_money = money;
    }
  },
};

const secret = Buffer.alloc(32, 19);
const signed = (event, label, now) => {
  const body = JSON.stringify(event);
  const id = event.webhook_event_id;
  return { body, now, label, headers: {
    "webhook-id": id,
    "webhook-timestamp": String(now),
    "webhook-signature": "v1," + createHmac("sha256", secret).update(`${id}.${now}.${body}`).digest("base64"),
  } };
};

const deliveries = Object.entries(api.webhooks).flatMap(([type, webhook]) => {
  const change = changeEvent[type.split(".")[0]];
  if (!change) return [];
  const samples = webhook.post.requestBody.content["application/json"].examples;
  const hasPrevious = api["x-flint-webhooks"].event_payload_schemas[type].properties.previous_attributes;
  return Object.entries(samples).flatMap(([audience, example]) => {
    const before = structuredClone(example.value);
    before.api_version = "2026-09-07";
    change(before.data.object, false, type);
    const after = structuredClone(example.value);
    after.api_version = "2026-09-07";
    change(after.data.object, true, type);
    if (hasPrevious) after.data.previous_attributes = before.data.object;
    const retained = structuredClone(before);
    const object = retained.data.object;
    if (type.startsWith("checkout_session.")) delete object.completion_outcome;
    if (type.startsWith("import.")) {
      delete object.kept_count;
      delete object.removed_count;
      delete object.removal_status;
    }
    if (type.startsWith("merchant.") && object.readiness) delete object.readiness.recommendations;
    const now = 1_800_000_000;
    const label = `${type}/${audience}`;
    return [
      signed(before, label + "/today", now),
      signed(after, label + "/final", now + 30),
      // Retries and resends re-sign the same stored payload, including its api_version.
      signed(retained, label + "/pending-retry", now + 3600),
      signed(retained, label + "/manual-resend", now + 86400),
      signed({ ...before, webhook_event_id: "whev_rollback_fixture" }, label + "/rollback", now + 86430),
    ];
  });
});

for (const fixture of heldCases.filter(({ event }) => event)) {
  const value = api.webhooks[fixture.event].post.requestBody.content["application/json"].examples[fixture.example].value;
  const label = `#${fixture.pr} ${fixture.event}/${fixture.example}`;
  deliveries.push(signed(value, label + "/current", 1_800_000_000));
  deliveries.push(signed(applyFixtureEdits(value, fixture.edits), label + "/final", 1_800_000_000));
}

test("both verifiers recognize signed old, new, and retained webhook snapshots", async (t) => {
  for (const name of Object.keys(changeEvent)) assert.ok(deliveries.some(({ label }) => label.startsWith(name + ".")));
  const malformed = structuredClone(api.webhooks["order.paid"].post.requestBody.content["application/json"].examples.merchant.value);
  delete malformed.data.object.order_id;
  const invalidDelivery = signed(malformed, "missing order_id", 1_800_000_000);
  const { verifyWebhookAsync } = await import(pathToFileURL(join(root, "node/webhooks.js")));
  const secretString = "whsec_" + secret.toString("base64");
  const nodeFailures = [];
  for (const delivery of deliveries) {
    const checked = await verifyWebhookAsync(Buffer.from(delivery.body), delivery.headers, {
      secrets: secretString, nowSeconds: delivery.now, baseUrl: "https://api.example.invalid",
    });
    if (!checked.known) {
      nodeFailures.push(`${delivery.label}: ${checked.reason}`);
      continue;
    }
    const object = JSON.parse(delivery.body).data.object;
    if (Object.hasOwn(object, "dispute_covered_money")) {
      const coverage = object.dispute_covered_money;
      assert.deepEqual(checked.event.data.object.dispute_covered_money,
        coverage === null ? null : { ...coverage, amount: String(coverage.amount) },
        delivery.label,
      );
    }
  }
  assert.deepEqual(nodeFailures, []);
  const rejected = await verifyWebhookAsync(Buffer.from(invalidDelivery.body), invalidDelivery.headers, {
    secrets: secretString, nowSeconds: invalidDelivery.now, baseUrl: "https://api.example.invalid",
  });
  assert.equal(rejected.known, false);

  const dir = mkdtempSync(join(tmpdir(), "flint-bridge-events-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = join(dir, "deliveries.json");
  writeFileSync(file, JSON.stringify([...deliveries, { ...invalidDelivery, invalid: true }]));
  const php = String.raw`
require 'php/src/autoload.php';
$deliveries = json_decode(file_get_contents($argv[1]), true, 512, JSON_THROW_ON_ERROR);
$failures = [];
foreach ($deliveries as $delivery) {
    $checked = \Flint\Webhooks::verifyDelivery($delivery['body'], $delivery['headers'], [
        'secrets' => $argv[2], 'now_seconds' => $delivery['now'], 'base_url' => 'https://api.example.invalid',
    ]);
    if ($checked['known'] === !empty($delivery['invalid'])) {
        $failures[] = $delivery['label'] . ': unexpected verification result';
    } elseif ($checked['known']) {
        $object = json_decode($delivery['body'], true, 512, JSON_THROW_ON_ERROR)['data']['object'];
        if (array_key_exists('dispute_covered_money', $object)) {
            $coverage = $object['dispute_covered_money'];
            if ($coverage !== null) $coverage['amount'] = (string) $coverage['amount'];
            $decoded = json_decode(json_encode($checked['event'], JSON_THROW_ON_ERROR), true, 512, JSON_THROW_ON_ERROR)['data']['object'];
            $value = $decoded['dispute_covered_money'] ?? null;
            $matches = $coverage === null
                ? $value === null
                : ($value['amount'] ?? null) === $coverage['amount'] && ($value['currency'] ?? null) === $coverage['currency'];
            if (!array_key_exists('dispute_covered_money', $decoded) || !$matches) {
                $failures[] = $delivery['label'] . ': unexpected dispute coverage';
            }
        }
    }
}
echo json_encode($failures, JSON_THROW_ON_ERROR);
`;
  const { stdout } = await exec("php", ["-r", php, file, secretString], { cwd: root, timeout: 120000 });
  assert.deepEqual(JSON.parse(stdout), []);
  t.diagnostic(`${deliveries.length} signed deliveries per SDK`);
});

const customer = "cus_01KEZF7C006X9JK6NZNA2SM9XD";
const subscription = "sub_01KEZF7C00BVRE8YDBXQB74BBM";
const variant = "var_01KEZF7C00PPWVJ2N321V84ASA";
const giftCard = "gc_01KEZF7C00RT1618WYBM1Y94CG";
const stripe = "pm_card_fixture";
const paymentSource = { credential_type: "stripe_payment_method", stripe: { payment_method: stripe } };
const inputLine = {
  order_line_item_id: "li_01KEZF7C008YPRCK7VDKTGWR31",
  requested_quantity: 1, return_reason_id: "rrsn_01KEZF7C00SEE2T4EYP1NXAH3E",
};
const preview = { subscription_id: subscription, expected_version: 1,
  line_items: [{ subscription_line_item_id: "sli_01KEZF7C00PPWVJ2N321V84ASA", quantity: 2 }] };
const requestCases = {
  CreateCustomerSessionRequest: [
    { customer_id: customer, capabilities: ["orders.read"] },
    { customer_id: customer, scopes: ["orders.read"] },
  ],
  SavePaymentMethodRequest: [
    { customer_id: customer, stripe_payment_method: stripe },
    { customer_id: customer, payment_source: paymentSource },
  ],
  SaveMePaymentMethodRequest: [
    { stripe_payment_method: stripe, bind_subscription_id: subscription },
    { payment_source: paymentSource, subscription_id: subscription },
  ],
  ReturnLineItemRequest: [
    { ...inputLine, requested_variant: variant },
    { ...inputLine, requested_variant_id: variant },
  ],
  UpdateReturnLineItemRequest: [
    { requested_variant: variant },
    { requested_variant_id: variant },
  ],
  ApplyOrderGiftCardRequest: [
    { code: "example-code" }, { store_credit_id: giftCard }, { gift_card_id: giftCard },
    { gift_card_id: giftCard, store_credit_id: giftCard },
  ],
  SubscriptionBillingStartInputImported: [
    { type: "imported", period_started_at: at, period_ends_at: at },
    { type: "imported", period_started_at: at, period_end_at: at },
  ],
  CreateSubscriptionPreviewRequest: [
    { ...preview, mode: "next_renewal" },
    { ...preview, mode: "quantity_change", billing_starts: "next_renewal" },
    { ...preview, mode: "quantity_change", billing_starts: "period_end" },
  ],
  CreateMeSubscriptionPreviewRequest: [
    { ...preview, mode: "next_renewal" },
    { ...preview, mode: "quantity_change", billing_starts: "next_renewal" },
    { ...preview, mode: "quantity_change", billing_starts: "period_end" },
  ],
};

test("Node and PHP request models accept and serialize both request spellings", async () => {
  const sdk = await import(pathToFileURL(join(root, "node/index.js")));
  const normalize = (value) => JSON.parse(JSON.stringify(value));
  for (const [type, inputs] of Object.entries(requestCases)) {
    for (const input of inputs) assert.deepEqual(normalize(sdk[`make${type}`](input)), input, type);
  }
  const php = String.raw`
require 'php/src/autoload.php';
$cases = json_decode($argv[1], true, 512, JSON_THROW_ON_ERROR);
foreach ($cases as $type => $inputs) {
    $model = 'Flint\\' . $type . 'Input';
    foreach ($inputs as $input) {
        $decoded = json_decode(json_encode(new $model($input), JSON_THROW_ON_ERROR), true, 512, JSON_THROW_ON_ERROR);
        if ($decoded != $input) throw new \RuntimeException($type . ': serialization changed the input');
    }
}
`;
  await exec("php", ["-r", php, JSON.stringify(requestCases)], { cwd: root, timeout: 30000 });
});
