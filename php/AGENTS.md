# Using Flint's PHP SDK

- Use `Flint\Client` and the generated services. Look up names in their PHPDoc
  or the [API reference](https://developers.withflintpay.com/reference/).
- Pass path IDs first, then one params array. Use `idempotencyKey:` where
  supported. Use `with()` for tokens, merchant context and time limits.
- Send amounts as integers in minor units. Save the key and params before
  any payment or refund. Reuse them after a timeout or process restart.
- Treat `FlintException::$outcome` of `unknown` as a possible completed write.
  Follow `retry` and `nextSteps`. Check for a declined attempt even on HTTP success.
- Read `->data` for one page or iterate the result for every item.
  `->response()` gives the request ID, replay flag, served date and warnings.
- Verify the original webhook bytes using the configured endpoint ID or
  secret. Deduplicate on `webhook_event_id` and handle unknown event types.
- Use `request()` for a route or API date outside the typed methods.

## Working on the package

Use PHP with cURL and OpenSSL, and Composer for PHPStan. Edit `php/src/` or `generator/php.ts`.
From the repository root run `npm --prefix php test` and `npm --prefix php run typecheck`.
To build another bundled API date, run `npm --prefix php run build -- --version YYYY-MM-DD`.
