# Using Flint's Node SDK

- Import `Flint` and resource types from `@flintpay/sdk`. Use the TypeScript
  declarations and the [API reference](https://developers.withflintpay.com/) to
  find the method or field.
- Pass path IDs, one params object, and options in that order. Use `FLINT_API_KEY`
  or a server-side credential. Pass per-request credentials as `token`. Use
  `.with({ merchantId, mode, sandboxId })` for repeated calls in the same context.
- Amounts are integers in minor units. For USD, `2500` is $25.00.
- Save the params and idempotency key for each payment and refund before sending.
  Reuse both after a timeout or process restart. Treat `outcome: "unknown"` as a
  possible completed write. Follow `retry` and `nextSteps` on `FlintError`.
- Inspect the returned payment attempt status. A decline can be an HTTP success.
- Await a list for one page, or use `for await` to traverse it. Keep the same
  filters when using a page token. Treat page tokens as opaque.
- Verify webhooks before handling them. Pass the configured endpoint ID for JWT
  or the configured secret for HMAC. Deduplicate on `webhook_event_id` and handle
  unrecognized event types.
- Use `.withResponse()` for status, request ID, served date, and replay metadata.
  Downloads are `Blob`s. Event stream iteration ends on a disconnect.
- Use `flint.request` for a route or date outside the package's typed surface.

## Working on the package

Run `npm ci` in `node/` first. Edit the client in `node/src/` or the generator in `generator/`.
From the repository root run `npm --prefix node test` and `npm --prefix node run typecheck`.
To build another bundled API date, run `npm --prefix node run build -- --version YYYY-MM-DD`.
