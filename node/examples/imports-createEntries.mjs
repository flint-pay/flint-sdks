import { Client } from "@flintpay/node";
const baseUrl = process.env.FLINT_BASE_URL || undefined;
const client = new Client({
  baseUrl,
  allowInsecureHttp: !!baseUrl && ["localhost", "127.0.0.1"].includes(new URL(baseUrl).hostname) && new URL(baseUrl).protocol === "http:",
});
// Persist this key with the action before sending; reuse it for every resubmission.
const idempotencyKey = crypto.randomUUID();

const result = await client.imports.createEntries(
  "imp_01KEZF7C001SNC628JC5FXZ3KT",
  {
    entries: [
      {
        key: "example",
        customer: {},
      },
    ],
    import_type: "customers",
  },
  { idempotencyKey: idempotencyKey },
);
console.log(result.import.import_id);
console.log(result.import.status);
