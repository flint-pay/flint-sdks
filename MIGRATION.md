# Migrate to version 10

Version 10 changes the client interfaces. In Node, switch from `@flintpay/node`
to `@flintpay/sdk`. In PHP, keep `flintpay/flint` and use `Flint\Client`.
Follow the [Node](node/README.md) or [PHP](php/README.md) examples to update
client construction, method arguments, pagination and webhook verification.

Keep the same idempotency key and parameters when retrying a payment or refund.
An unknown outcome means the original write may have succeeded.

[Migration notes through version 9](https://github.com/flint-pay/flint-sdks/blob/v9.0.0-beta.2/MIGRATION.md)
