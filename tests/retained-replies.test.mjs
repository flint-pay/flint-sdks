import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";
import { promisify } from "node:util";

const source = resolve(import.meta.dirname, "..");
const root = resolve(process.env.FLINT_SDK_TEST_ROOT ?? source);
const exec = promisify(execFile);
const api = JSON.parse(readFileSync(join(source, "spec/openapi.json"), "utf8"));
const money = { amount: 100, currency: "USD" };

const operations = new Map();
for (const [path, methods] of Object.entries(api.paths))
  for (const [method, operation] of Object.entries(methods))
    if (operation?.operationId) operations.set(operation.operationId, { path, method });
const example = (operation, status) => {
  const { path, method } = operations.get(operation);
  const content = api.paths[path][method].responses[status].content["application/json"];
  return structuredClone(content.example ?? Object.values(content.examples)[0].value);
};
const orderOf = (reply) => reply.data.order ?? reply.data;

// Remove the fields that became required during the 8.0.0 prereleases, as a
// reply recorded before then leaves them out.
function beforeStable(reply) {
  const order = orderOf(reply);
  for (const field of ["has_unshipped_quantity", "loyalty", "placed_on_account_at"]) delete order[field];
  for (const line of order.line_items) delete line.digital_delivery_url;
  return reply;
}
const edited = (reply, edit) => {
  edit(reply);
  return reply;
};

const cases = [
  { label: "current order", operation: "getOrder", status: 200, reply: example("getOrder", 200) },
  { label: "order recorded before 8.0.0", operation: "createOrder", status: 201, reply: beforeStable(example("createOrder", 201)) },
  { label: "payment recorded before 8.0.0", operation: "payOrder", status: 200, reply: beforeStable(example("payOrder", 200)) },
  { label: "checkout session recorded before 8.0.0", operation: "createCheckoutSession", status: 200,
    reply: edited(example("createCheckoutSession", 200), ({ data }) => { delete data.completion_outcome; delete data.subscription_ids; }) },
  { label: "settings recorded before home_shop_id", operation: "updateSettings", status: 200,
    reply: edited(example("updateSettings", 200), ({ data }) => { delete data.checkout.home_shop_id; }) },
  { label: "carry-out handover without a type", operation: "getOrder", status: 200, handover: { type: null, location: "loc_01KEZF7C00CMHRRYA3MV996JB2" },
    reply: edited(example("getOrder", 200), ({ data }) => { data.handover = { location_id: "loc_01KEZF7C00CMHRRYA3MV996JB2" }; }) },
  { label: "carry-out handover", operation: "getOrder", status: 200, handover: { type: "carry_out", location: "loc_01KEZF7C00CMHRRYA3MV996JB2" },
    reply: edited(example("getOrder", 200), ({ data }) => { data.handover = { type: "carry_out", location_id: "loc_01KEZF7C00CMHRRYA3MV996JB2" }; }) },
  { label: "carry-out handover without a location", operation: "getOrder", status: 200, refused: true,
    reply: edited(example("getOrder", 200), ({ data }) => { data.handover = { type: "carry_out" }; }) },
  // Flint serves recorded data under the current names, so the names the API
  // retired in December 2026 don't decode.
  { label: "order with the retired gross_money", operation: "getOrder", status: 200, refused: true,
    reply: edited(example("getOrder", 200), ({ data }) => {
      const [line] = data.line_items;
      line.refundable = { quantity: 1, gross_money: money, discount_money: money, tax_money: money, total_money: money };
    }) },
];

test("Node and PHP decode replies recorded before 8.0.0 and refuse retired shapes", async (t) => {
  const { resource } = await import(pathToFileURL(join(root, "node/descriptors/root.js")));
  const { executeCodec } = await import(pathToFileURL(join(root, "node/runtime.js")));
  const plans = new Map();
  for (const file of readdirSync(join(root, "node/descriptors/resources"))) {
    if (!file.endsWith(".js")) continue;
    const plan = resource(file.slice(0, -3));
    for (const op of plan.operations) plans.set(op.id, { op, definitions: plan.definitions });
  }
  for (const { label, operation, status, reply, refused, handover } of cases) {
    const { op, definitions } = plans.get(operation);
    const decode = () => executeCodec(reply, op.responses[status].codec, { mode: "response", path: "response", definitions });
    if (refused) {
      assert.throws(decode, label);
      continue;
    }
    let decoded;
    assert.doesNotThrow(() => { decoded = decode(); }, label);
    if (handover) {
      assert.equal(decoded.data.handover.location_id, handover.location, label);
      assert.equal(decoded.data.handover.type ?? null, handover.type, label);
    }
  }

  const directory = mkdtempSync(join(tmpdir(), "flint-retained-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const file = join(directory, "cases.json");
  writeFileSync(file, JSON.stringify(cases));
  const php = String.raw`
require 'php/src/autoload.php';
$source = new \Flint\Internal\DescriptorSource('php/src/descriptors', true);
foreach (json_decode(file_get_contents($argv[1]), false, 512, JSON_THROW_ON_ERROR) as $case) {
    $error = null;
    try {
        $plan = $source->operation($case->operation)['responses'][$case->status];
        \Flint\Codec::execute($case->reply, $plan['codec'], [
            'mode' => 'response', 'path' => 'response', 'definitions' => $source->definitions(),
        ]);
    } catch (\Throwable $caught) {
        $error = $caught;
    }
    if (($error !== null) !== !empty($case->refused)) {
        throw new \RuntimeException($case->label . ': ' . ($error?->getMessage() ?? 'was accepted'), previous: $error);
    }
}
if (!method_exists(\Flint\OrderHandoverReply::class, 'getType')) throw new \RuntimeException('OrderHandoverReply::getType is missing');
`;
  await exec("php", ["-r", php, file], { cwd: root, timeout: 60000 });
});
