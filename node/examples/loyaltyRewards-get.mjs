import { Client } from "@flintpay/node";
const baseUrl = process.env.FLINT_BASE_URL || undefined;
const client = new Client({
  baseUrl,
  allowInsecureHttp: !!baseUrl && ["localhost", "127.0.0.1"].includes(new URL(baseUrl).hostname) && new URL(baseUrl).protocol === "http:",
});
const result = await client.loyaltyRewards.get(
  "lyr_01KEZF7C00GZKT1QDMQAHRE08N"
);
console.log(result.loyalty_program_id);
console.log(result.loyalty_reward_id);
