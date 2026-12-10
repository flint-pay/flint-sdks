import { Client } from "@flintpay/node";
const baseUrl = process.env.FLINT_BASE_URL || undefined;
const client = new Client({
  baseUrl,
  allowInsecureHttp: !!baseUrl && ["localhost", "127.0.0.1"].includes(new URL(baseUrl).hostname) && new URL(baseUrl).protocol === "http:",
});
// Persist this key with the action before sending; reuse it for every resubmission.
const idempotencyKey = crypto.randomUUID();

const result = await client.loyaltyPrograms.update(
  "lyp_01KEZF7C0083JRQXG1X4BTTXX3",
  {
    automatic_enrollment_enabled: true,
  },
  { idempotencyKey: idempotencyKey },
);
console.log(result.loyalty_program_id);
console.log(result.status);
