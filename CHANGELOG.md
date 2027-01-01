# Changelog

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
