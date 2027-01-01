# Changelog

## 10.0.0-beta.2

Adds quotes and invoice balance requests. Both SDKs still use API version `2026-12-14`.

- **Quotes:** `quotes` creates, updates, sends, lists and cancels quotes, and downloads their PDFs. With a customer session, `me.getQuote`, `me.acceptQuote`, `me.declineQuote` and `me.requestQuoteChanges` let the buyer answer one on your site.
- **Invoice balances:** `invoices.requestPayment` asks the buyer for a balance that is due on request, such as when the work is finished.
- **New fields:** `quote_id` on an invoice, and `automatic_collection_status` on a buyer's invoice.
- **Next.js:** `error instanceof FlintError` now works when pages and route handlers share one client.

No existing method or field was removed. Betas can still change, so pin the exact version until `10.0.0`.

## 10.0.0-beta.1

First beta of Flint's new Node and PHP SDKs. Both use API version `2026-12-14`.

- **Node:** install `@flintpay/sdk`. It replaces `@flintpay/node`, which gets no new versions. Needs Node 22 or later.
- **PHP:** `flintpay/flint` keeps its name, but the client is new. Needs PHP 8.2 or later.
- **Failed payments and refunds:** `error.outcome` tells you whether Flint did nothing (`not_applied`) or the action may have gone through (`unknown`). For `unknown`, keep the idempotency key and don't start a replacement.
- **Retries:** after a dropped connection or a temporary error, the SDK sends the same request again with the same idempotency key, and waits as long as Flint asks.
- **Webhooks:** verify an event with one call. If its shape is from another API version, the SDK reads it back in yours.
- **Partner apps:** connect merchants and call the API for each one with short-lived tokens, without storing merchant keys.

Betas can still change. Pin the exact version until `10.0.0`. Moving from an older Flint SDK means rewriting your calls, so read the guide first: https://developers.withflintpay.com/docs/guides/sdks

[Earlier releases](https://github.com/flint-pay/flint-sdks/blob/v9.0.0-beta.2/CHANGELOG.md)
