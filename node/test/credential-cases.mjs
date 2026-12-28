import Flint, { FlintError } from "@flintpay/sdk";

const message = "Set FLINT_API_KEY on the server or pass apiKey. For calls that need no credential, pass apiKey: null.";

// Run with no environment key in Node and with no process global in workerd.
export async function checkMissingKey({ current, older, secret }) {
  const sent = [];
  const options = { baseUrl: "https://flint.invalid", fetch: async (_url, { headers }) => {
    sent.push(headers.get("Authorization"));
    return Response.json({ data: {} });
  } };
  const client = new Flint(options);
  const pay = client.orders.pay("ord_fixture", { action: "pay" }, { idempotencyKey: "pay:fixture" });
  const failure = await pay.catch(error => error);
  if (!(failure instanceof FlintError) || failure.code !== "credential_error" ||
      failure.outcome !== "not_applied" || failure.retry !== "none" || failure.message !== message) {
    throw new Error("A missing key must fail the payment locally with credential instructions");
  }
  const verify = item => client.webhooks.verify(item.body, item.headers, { secret });
  const event = await verify(current);
  if (event.webhook_event_id !== current.event.webhook_event_id) throw new Error("Verification needs no API key");
  const read = await verify(older).catch(error => error);
  if (!(read instanceof FlintError) || read.code !== "webhook_read_failed" || read.message !== message ||
      read.error?.api_version !== older.event.api_version) {
    throw new Error("A missing read-back key must retain the signed event and give credential instructions");
  }
  if (sent.length) throw new Error("Unexpected request without a configured credential");

  await new Flint({ ...options, apiKey: null }).orders.list();
  await client.orders.list(undefined, { token: "call-token" });
  await client.oauth.revokeToken({ token: "fixture" }); // The API takes no credential here.
  if (sent.length !== 3 || sent[0] !== null || sent[1] !== "Bearer call-token" || sent[2] !== null) {
    throw new Error("Explicit no-key and per-call credentials must work without an environment key");
  }
}
