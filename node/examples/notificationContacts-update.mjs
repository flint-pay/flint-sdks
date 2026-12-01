import { Client } from "@flintpay/node";
const baseUrl = process.env.FLINT_BASE_URL || undefined;
const client = new Client({
  baseUrl,
  allowInsecureHttp: !!baseUrl && ["localhost", "127.0.0.1"].includes(new URL(baseUrl).hostname) && new URL(baseUrl).protocol === "http:",
});
// Persist this key with the action before sending; reuse it for every resubmission.
const idempotencyKey = crypto.randomUUID();

const result = await client.notificationContacts.update(
  "ntc_01KEZF7C005MC9B0Y6NM7HZDYE",
  {
    order_emails: "off",
  },
  { idempotencyKey: idempotencyKey },
);
console.log(result.notification_contact_id);
console.log(result.status);
