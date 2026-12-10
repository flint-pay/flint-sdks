import { Client } from "@flintpay/node";
const baseUrl = process.env.FLINT_BASE_URL || undefined;
const client = new Client({
  baseUrl,
  allowInsecureHttp: !!baseUrl && ["localhost", "127.0.0.1"].includes(new URL(baseUrl).hostname) && new URL(baseUrl).protocol === "http:",
});
// Persist this key with the action before sending; reuse it for every resubmission.
const idempotencyKey = crypto.randomUUID();

const result = await client.loyaltyAccounts.update(
  "lya_01KEZF7C00RBTT7GJAWBT2GDH2",
  {
    expected_version: 2,
    status: "inactive",
  },
  { idempotencyKey: idempotencyKey },
);
console.log(result.customer_id);
console.log(result.loyalty_account_id);
