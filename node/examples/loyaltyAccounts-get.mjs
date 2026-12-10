import { Client } from "@flintpay/node";
const baseUrl = process.env.FLINT_BASE_URL || undefined;
const client = new Client({
  baseUrl,
  allowInsecureHttp: !!baseUrl && ["localhost", "127.0.0.1"].includes(new URL(baseUrl).hostname) && new URL(baseUrl).protocol === "http:",
});
const result = await client.loyaltyAccounts.get(
  "lya_01KEZF7C00RBTT7GJAWBT2GDH2"
);
console.log(result.customer_id);
console.log(result.loyalty_account_id);
