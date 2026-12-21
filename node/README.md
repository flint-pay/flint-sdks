# Flint Public API SDK

The client sends requests to `https://api.withflintpay.com`, which serves sandbox and live mode: a `flint_test_` key runs in your sandbox, a `flint_live_` key in live mode. See the [Flint SDK guide](https://developers.withflintpay.com/docs/guides/sdks) for setup and integration guides, and the [changelog](https://github.com/flint-pay/flint-sdks/blob/main/CHANGELOG.md) for release history.

Generated with [Flint's SDK generator](https://github.com/flint-pay/sdk-generator).

## Install

```sh
npm install @flintpay/node@9.0.0-beta.1
```

Requires Node.js 22.3+, or Node.js 22.12+ to `require()` from CommonJS. TypeScript projects need TypeScript 5.9+ with NodeNext module resolution and `@types/node` 20.19.0+ on the 20.x line or 22.16.0+. For a Node.js 22 project, use `npm install --save-dev @types/node@22`.

## Quickstart

Configure the client and configure default credentials as described in the authentication guide, then replace the sample values with your own. Optionally set FLINT_BASE_URL to override the API default server (https://api.withflintpay.com).

```typescript
import { Client, SdkError } from "@flintpay/node";
const baseUrl = process.env.FLINT_BASE_URL || undefined;
const client = new Client({
  baseUrl,
  allowInsecureHttp: !!baseUrl && ["localhost", "127.0.0.1"].includes(new URL(baseUrl).hostname) && new URL(baseUrl).protocol === "http:",
});

// Persist this key with the action before sending; reuse it for every resubmission.
const idempotencyKey = crypto.randomUUID();

try {
  const result = await client.paymentIntents.create(
    {
      amount_money: {
        amount: "5000",
        currency: "USD",
      },
      payment_options: ["card"],
    },
    { idempotencyKey: idempotencyKey },
  );
  console.log(result);
} catch (error) {
  if (!(error instanceof SdkError)) throw error;
  console.error(error.message, error.status, error.code, error.requestId);
  if (error.outcome === "unknown") {
    // Reconcile with the API before resubmitting this action.
    console.error("The request may have succeeded; check its current state.");
  }
  throw error;
}
```

[Run the standalone example](examples/paymentIntents-create.mjs)

Methods return the decoded body, except result-mode operations, which return `result.data` and `result.lastResponse`; the [API reference](REFERENCE.md) lists each operation's mode. Call `await client.close()` when finished to release open streams.

## More examples

### paymentIntents.get

Returns a single payment intent by ID. Unverified fee fields are omitted; read the intent again later for verified fees. For a standalone payment intent in requires_action, call confirm without payment_source to retrieve current_payment_action.

```typescript
const paymentIntentsGetResult = await client.paymentIntents.get(
  "pi_01KEZF7C00G8H9D509YEV22P7R"
);
console.log(paymentIntentsGetResult);
```

[Run the standalone example](examples/paymentIntents-get.mjs)

### refunds.create

Creates a refund for an issued credit note on a paid invoice, an order, a payment intent, a captured gift card redemption, or a gift card load. Set refund_type to credit_note with credit_note_id to refund credit; omit amount_money to refund all available credit, resolved when Flint accepts the request. Credit-note refunds return card and bank payments collected through Flint, largest remaining first; gift card value is not refunded through credit notes yet. Set refund_type to full for the full remaining refundable amount, amount for an explicit amount_money, or targets for named line items, charges, and taxes. When an amount refund names targets, their current values must add up to amount_money. If they total less, Flint returns LIMIT_EXCEEDED with their current total in details[0].maximum_money. To refund a gift card redemption made outside a Flint order, set refund_type to amount and send one tender_allocations entry per redemption, with no order_id. A created refund is returned even when processing fails; inspect `status` and `failure_reason`. A same-key replay returns the original refund without another money attempt. For a subscription renewal, choosing reason out_of_stock also requests cancellation of any eligible unshipped shipment once the order is fully refunded. Flint releases its committed stock. Read the order to see its fulfillment status.

```typescript
// Persist this key with the action before sending; reuse it for every resubmission.
const refundsCreateIdempotencyKey = crypto.randomUUID();

const refundsCreateResult = await client.refunds.create(
  {
    order_id: "ord_01ARZ3NDEKTSV4RRFFQ69G5FAV",
    refund_type: "full",
  },
  { idempotencyKey: refundsCreateIdempotencyKey },
);
console.log(refundsCreateResult.merchant_id);
console.log(refundsCreateResult.refund_id);
```

[Run the standalone example](examples/refunds-create.mjs)

## Errors and retries

Failed calls throw `SdkError` with `message`, `status`, `code` and `requestId`. An `outcome` of `unknown` means the request may have succeeded, so check the current state before resubmitting. Each operation retries according to its declared policy; the [API reference](REFERENCE.md) lists its attempt limit. See [errors](RUNTIME.md#responses-and-errors) and [retries](RUNTIME.md#retries-and-idempotency).

Check an error's class to handle a specific failure; every class extends `SdkError`:

```js
import { errors } from '@flintpay/node';
async function handleSdkRequest(request) {
  try {
    return await request(); // Pass a function that calls a resource method.
  } catch (error) {
    if (error instanceof errors.NotFoundError) console.error(error.message);
    else throw error;
  }
}
```

## Pagination

List operations such as `apiKeys.list` also have `listItems` and `listPages` methods that fetch pages lazily. See [pagination](RUNTIME.md#pagination-and-polling).

## Webhooks

Verify each delivery with `await client.verifyWebhookAsync(rawBody, headers, { endpointIds })` on the original request bytes, never re-encoded JSON. Standalone verification accepts a trusted base URL and endpoint IDs; see the runtime guide. See [verifyWebhook examples and errors](RUNTIME.md#webhooks-and-recovery).

## Documentation

Optionally set FLINT_BASE_URL to override the API default server. Supply the credential environment variables shown in the quickstart. Example IDs are placeholders: replace them with IDs from that environment.

Selected methods use positional path arguments; check their signatures. Request options are the last argument.

- [API reference](REFERENCE.md): resource index linking to operation files under reference/
- [Models](MODELS.md): model index, fields and descriptions
- [Runtime guide](RUNTIME.md): request options, errors, retries, pagination and webhooks
- [default-credentials](guides/default-credentials.md)
- [license-keys](guides/license-keys.md)
- [pagination-and-retries](guides/pagination-and-retries.md)
- [partner-oauth](guides/partner-oauth.md)
- [Agent index](llms.txt): a small documentation entry point
- `examples/`: a runnable script per operation. Run `node examples/RESOURCE-METHOD.mjs`; examples are checked with TypeScript checkJs.

Package 9.0.0-beta.1, generated for API 2026-12-14.
