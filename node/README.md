# Flint SDK for Node.js

Set `FLINT_API_KEY` on the server, pass `apiKey` when you create the client,
or pass a `token` for one request. If you omit both options, the SDK reads
`FLINT_API_KEY` when you make the call. If the variable is missing or blank,
the SDK returns `credential_error` with `outcome: "not_applied"` without
sending the request. To send calls without a credential, pass `apiKey: null`.
Calls that never take one, such as `oauth.revokeToken`, work without a key.

Amounts are integers in minor units.

```ts
import Flint from "@flintpay/sdk";

const flint = new Flint();
const order = await flint.orders.create({
  line_items: [{
    type: "custom",
    name: "Design consultation",
    quantity: 1,
    unit_price_money: { amount: 2500, currency: "USD" },
    fulfillment: { requirement: "none" },
  }],
}, { idempotencyKey: `order:${cart.id}` });
```

Pass path IDs first, then one params object and request options. Await a list call for
one page, or iterate for every item.

```ts
const page = await flint.orders.list({ page_size: 20 });
for await (const order of flint.orders.list({ payment_status: ["paid"] })) {
  console.log(order.order_id);
}
```

Call `.withResponse()` to get `{ data, response }`. The response includes the HTTP
status, headers, request ID, served API date, replay flag, key sent, and warnings.

## Pay and recover

Save the key and params before paying an order or creating a refund. Use them again
if you have to resume the same action, including after a restart. The SDK generates
a key for a single call where the API makes it optional.

Use 1 to 255 printable ASCII characters after trimming leading and trailing
spaces and tabs, and encode other text with `encodeURIComponent(id)` before
the first request. If another client already sent a key with other characters,
retry with that client and the original key.

A payment decline can be returned as a successful response with a failed payment
attempt. Check the attempt status before fulfilling the order.

A `FlintError` with `outcome: "unknown"` means the action may have applied.
Keep the key and don't start a replacement. For `retry: "same_request"`, send
the saved params with the same key. For `after_refresh`, read the resource and
follow `nextSteps`.

Reads and calls that never went out report `not_applied`. After a write goes
out, only Flint can confirm that it did nothing. If an attempt may have applied,
only a success or a replayed `not_applied` settles the call.

If `error.unanswered` is true, at least one write attempt got no readable
answer. Tell the buyer the payment may have gone through. If you retry,
reuse the same key and params. If Flint refused the payment and `unanswered`
is false, show Flint's message even when the outcome is unknown.
`error.details` lists the facts Flint gave, such as `error.details[0]?.reason`.
`error.headers` holds the last response's headers or `null` if none arrived.
Read the retry delay with `error.headers?.get("Retry-After")`.
For a positive `Retry-After` or `Retry-After-Ms`, the SDK waits at least that
long before retrying. To spread out retries, it adds a random delay of up to
500 ms or 25% of the wait, whichever is longer. The extra delay never exceeds
5 seconds or half the time left after the required wait.

A replay returns the result as Flint recorded it. If `response.replayed` is
true and `response.apiVersion` differs from `API_VERSION`, read the resource
by ID to get its current shape.

For refunds that issue store credit, save the replacement codes in
`data.gift_card_codes` securely. If `response.warnings` contains
`replacement_codes_unavailable`, repeat the same refund with the same key to
recover the codes. Refund reads, lists, and events omit the codes.

## Verify webhooks

```ts
async function handle(request: Request) {
  const event = await flint.webhooks.verify(request, { endpointId: "whep_123" });
  switch (event.event_type) {
    case "order.paid":
      await recordOnce(event.webhook_event_id, event.data.object.order_id);
      break;
    default:
      // Acknowledge events you don't handle, including new types.
      break;
  }
  return new Response(null, { status: 204 });
}
```

Pass the original `Request` or raw bytes and headers. For a configured HMAC endpoint,
pass `{ secret }` instead. JWT verification uses Flint's production issuer by default.
Set `webhookIssuer` if your endpoint uses another issuer.

Webhook verification needs a credential only if the SDK has to read the
event back from Flint. The SDK checks the event's own `api_version` and skips the
read if the payload shape hasn't changed.

For `webhook_invalid`, log the error message privately and send the caller a plain HTTP 400.
Return HTTP 500 for
`webhook_keys_unavailable` or `webhook_read_failed` so Flint retries.
`webhook_version_mismatch` means the event's data is missing or incompatible.
Return HTTP 500 until you can handle it. Both read and version errors carry
the verified original in `error.error`.

## Connect a merchant to your partner app

Partner and workload sign-in don't support Cloudflare Workers yet.

Register your redirect URI and the public half of a P-256 key with Flint.
Keep the unencrypted PKCS#8 PEM on your server. Set `keyId` when rotating
keys at a JWKS URL. You can also pass `assertion` instead of `privateKey`
to get a signed JWT from a key service or a registered OIDC provider.

```ts
import { PartnerApp, type Install } from "@flintpay/sdk/partner";

const app = new PartnerApp({
  clientId: process.env.FLINT_CLIENT_ID!,
  privateKey: process.env.FLINT_PRIVATE_KEY!,
});

async function connect(studioId: string) {
  await requireAccess(studioId);
  const { url, state, attempt } = await app.startInstall({
    redirect_uri: "https://example.com/flint/callback", mode: "test",
  });
  session.flint ??= {};
  session.flint[state] = { studioId, attempt };
  return Response.redirect(url);
}
```

Keep attempts in the current browser's server-side session, indexed by
`state` so two tabs can connect different customers. Each attempt holds
the PKCE verifier and expires after one hour. You can also pass `scope`,
`merchant_id` and, in test mode, `sandbox_id`.

```ts
async function callback(request: Request) {
  const state = new URL(request.url).searchParams.get("state") ?? "";
  const saved = session.flint?.[state];
  delete session.flint?.[state];
  if (!saved?.attempt) throw new Error("Start the install again.");

  await requireAccess(saved.studioId);
  const install = await app.finishInstall(request.url, saved.attempt);
  await confirmAccountName(saved.studioId, install.merchant_id);
  await saveInstall(saved.studioId, install);
}
```

Check that the current user can still connect the customer who started
the install. If you didn't specify a merchant, show the Flint account
name and ask for confirmation before linking. Enforce one customer per
`merchant_id`. Save the returned IDs, mode and permissions. The result
contains no token. If the exchange loses its response, the install may
already be active. Send the merchant through consent again.

Use the saved install. Never take a merchant ID from request input.

```ts
const install = await loadInstall(studioId);
const merchant = app.merchant(install);
const orders = await merchant.orders.list();
```

Each client stays with that merchant, mode and sandbox, even after
`with()`. Test installs require `sandbox_id` so a moved grant can't
silently redirect a write. Merchants share one app token per mode.

### Give a worker access to one merchant

Keep your private key on the backend. Send the worker only its 15-minute
token and the saved context over a private channel.

```ts
const oauth = new Flint({ apiKey: null }).oauth;
const workerToken = await oauth.exchangeToken({
  grant_type: "client_credentials", mode: install.mode, merchant_id: install.merchant_id,
  ...await app.clientAuthentication(),
});

function worker(token: string, context: Install) {
  return new Flint(token).with({
    mode: context.mode, merchantId: context.merchant_id,
    ...(context.mode === "test" && { sandboxId: context.sandbox_id }),
  });
}
```

Call `clientAuthentication()` again for every exchange or revocation.
Revoke a worker token when the worker finishes. For a merchant signup,
exchange each mode's code with the original PKCE verifier and omit
`redirect_uri`. To compare installs with your records, use a live app
token without merchant headers.

```ts
await oauth.revokeToken({ token: workerToken.access_token, ...await app.clientAuthentication() });

const signup = await oauth.exchangeToken({
  grant_type: "authorization_code", code: signupCode, code_verifier: signupVerifier,
  ...await app.clientAuthentication(),
});

const live = await oauth.exchangeToken({
  grant_type: "client_credentials", mode: "live", ...await app.clientAuthentication(),
});
for await (const record of new Flint(live.access_token).partnerApps.listInstalls(install.partner_app_id)) {
  await compareInstall(record.partner_app_install_id);
}
```

## Sign in from CI or a cloud server

Configure a workload identity in Flint. Supply a function that reads a
current OIDC token for `https://api.withflintpay.com` each time it runs.
This example reads a projected Kubernetes token. Only local development
uses a sandbox API key.

```ts
import { readFile } from "node:fs/promises";
import { workloadIdentity } from "@flintpay/sdk/workload";

const platformToken = () => readFile("/var/run/secrets/flint/token", "utf8");
const cloud = process.env.APP_ENV === "local"
  ? new Flint()
  : new Flint({ apiKey: workloadIdentity(process.env.FLINT_WORKLOAD_IDENTITY_ID, platformToken) });
```

Partner and workload sign-in never fall back to `FLINT_API_KEY`. A sign-in
failure returns `credential_error`. If the API call's own timeout or
deadline expires during sign-in, you get `request_timeout` or
`deadline_exceeded`. In all three cases, the SDK hasn't sent the API call,
so `outcome` is `not_applied` and `unanswered` is `false`.

The SDK renews partner and workload tokens automatically. On AWS request
`DurationSeconds: 900` to leave time for payment retries. Shorter tokens
work, but a call keeps its original token through retries. If it expires
or Flint returns 401, a payment can stay `unknown`. Fix the credential
and send the same params with the same key. A workload identity shares keys
with its merchant's API keys. An install has its own, so retry under the same
install: switching to the merchant's API key can charge twice.

## Handle installed merchant webhooks

Verify the delivery with your configured endpoint ID before using
`source`. If the payload shape changed, the SDK reads the platform's
copy of the event. It belongs to the app owner's live account, even
for a test install. An install token can't read it.

Use a live workload identity for the app owner with `webhooks.read`
and permission to read the resource, such as `commerce.orders.read`
for an order. This example uses the platform token function above.

```ts
const owner = new Flint({
  apiKey: workloadIdentity(process.env.FLINT_OWNER_WORKLOAD_IDENTITY_ID, platformToken),
});

async function installedMerchant(request: Request) {
  const event = await owner.webhooks.verify(request, { endpointId: configuredEndpointId });
  if (event.event_source === "installed_merchants" && event.source) {
    return app.merchant(event.source);
  }
}
```

Without an owner credential, set the endpoint to the SDK's API date
and verify with `new Flint({ apiKey: null })`. A delivery that needs
a read-back will fail with `webhook_read_failed`.

## Use another API date

Typed methods send the package's `API_VERSION`. Use `flint.request(method, path,
params, { apiVersion })` for an endpoint or date outside the generated methods.
For every JSON response, `flint.request` returns the entire parsed body, including
`data`, `request_id`, and `meta` when present. This also applies to routes the SDK knows.

[API reference](https://developers.withflintpay.com/reference/?ref=npm-node) · [API releases](https://developers.withflintpay.com/changelog?ref=npm-node)
