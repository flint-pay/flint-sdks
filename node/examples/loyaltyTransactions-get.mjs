import { Client } from "@flintpay/node";
const baseUrl = process.env.FLINT_BASE_URL || undefined;
const client = new Client({
  baseUrl,
  allowInsecureHttp: !!baseUrl && ["localhost", "127.0.0.1"].includes(new URL(baseUrl).hostname) && new URL(baseUrl).protocol === "http:",
});
const result = await client.loyaltyTransactions.get(
  "lyt_01KEZF7C00T5DD31YDX4MD4FSK"
);
console.log(result.customer_id);
console.log(result.loyalty_account_id);
