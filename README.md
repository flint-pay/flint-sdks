# Flint SDKs

Official Node.js/TypeScript and PHP SDKs for Flint.

## Upgrade from 8.x

SDK 8.x breaks on the current API. This affects you if you installed PHP with `composer require flintpay/flint`, which picks 8.0.0 by default, or if your npm range is `^8.0.0`. Orders and other responses whose fields changed in December 2026 fail to decode. No stable 8.x release is planned.

Upgrade to the 9.0.0 prerelease:

```sh
npm install @flintpay/node@9.0.0-beta.2
composer require flintpay/flint:9.0.0-beta.2
```

**Don't retry `orders->create` blindly on PHP 8.0.0.** It throws `UnexpectedResponseError` after Flint has created the order, so another call with a new idempotency key can create a second order. List your recent orders with 9.0.0-beta.2 before you create the order again.

Then follow the [9.0.0-beta.2 migration notes](MIGRATION.md#changes-in-900-beta2).

## Install

Use the package quickstart for the exact version. npm's `next` tag points to the newest prerelease. Composer requires an explicit prerelease version. Review [the migration guide](MIGRATION.md) before upgrading and [the changelog](CHANGELOG.md) for release notes.

- **PHP:** [Packagist](https://packagist.org/packages/flintpay/flint) · [Installation and quickstart](php/README.md) · [API reference](php/REFERENCE.md)
- **Node.js / TypeScript:** [npm](https://www.npmjs.com/package/@flintpay/node) · [Installation and quickstart](node/README.md) · [API reference](node/REFERENCE.md)

Each package guide includes its own requirements, installation command and examples. Read [the migration guide](MIGRATION.md) when upgrading.

## SDK ↔ API versions

| SDK version (Node and PHP)  | API version  |
| --------------------------- | ------------ |
| `9.0.0-beta.2`              | `2026-12-14` |
| `9.0.0-beta.1`              | `2026-12-14` |
| `8.0.0`                     | `2026-12-14` |
| `8.0.0-beta.19`             | `2026-09-07` |
| `8.0.0-beta.18`             | `2026-09-07` |
| `8.0.0-beta.17`             | `2026-09-07` |
| `8.0.0-beta.15`             | `2026-09-07` |
| `8.0.0-beta.13`             | `2026-09-07` |
| `8.0.0-beta.12`             | `2026-09-07` |
| `8.0.0-beta.11` | `2026-09-07` |
| `8.0.0-beta.10` (PHP only)  | `2026-09-07` |
| `8.0.0-beta.9`              | `2026-09-07` |
| `8.0.0-beta.8`              | `2026-09-07` |
| `8.0.0-beta.7`              | `2026-09-07` |
| `8.0.0-beta.6`              | `2026-09-07` |
| `8.0.0-beta.5`              | `2026-09-07` |
| `8.0.0-beta.4`              | `2026-09-07` |
| `8.0.0-beta.3`              | `2026-09-07` |
| `8.0.0-beta.2`              | `2026-09-07` |
| `8.0.0-beta.1`              | `2026-09-07` |
| `7.0.0`                     | `2026-09-07` |
| `6.0.0`                     | `2026-09-07` |
| `5.1.0`                     | `2026-09-07` |
| `5.0.0`                     | `2026-09-07` |
| `4.0.0`                     | `2026-09-07` |
| `3.0.0`                     | `2026-09-07` |
| `3.0.0-beta.20261012044000` | `2026-09-07` |
| `3.0.0-beta.20261009223830` | `2026-09-07` |
| `3.0.0-beta.20261008013000` | `2026-09-07` |
| `3.0.0-beta.20261007031000` | `2026-09-07` |
| `3.0.0-beta.20261006230000` | `2026-09-07` |
| `3.0.0-beta.20261006210100` | `2026-09-07` |
| `3.0.0-beta.20261006020957` | `2026-09-07` |
| `3.0.0-beta.20261003024310` | `2026-09-07` |
| `2.0.0`                     | `2026-09-07` |
| `0.4.0-beta.1`              | `2026-09-07` |
| `0.3.0-beta.1`              | `2026-09-07` |

The API version identifies the pinned contract used to generate the SDK. The SDK sends this version in the `Flint-Version` request header. SDK versions and API versions are independent: multiple SDK releases can target the same API version. When upgrading, review both the SDK changes and any API-version change.

## Contract and authentication

The pinned API version is `2026-12-14`. The `9.0.0-beta.2` prerelease exposes 802 operations from the pinned export, including merchant shops, public shop and listing reads, shop checkout resolution, PDF downloads, redirects, an event stream, and the form-encoded OAuth token, revocation and CLI device operations. Only the browser-only OAuth consent redirect is excluded; build its URL with the [partner OAuth helpers](node/guides/partner-oauth.md). Outbound methods are grouped by resource, such as `client.paymentIntents.create()`, `client.orders.get()` and `client.refunds.create()`. Namespaces follow the first API path segment after `/v1`; method names follow the operation ID without that namespace noun.

Named credential modes cover merchant API keys and bearer tokens, customer sessions, onboarding, checkout bearer tokens, and invoice tokens. Select the mode appropriate to the operation. Merchant default credentials support environment keys and tokens, GitHub Actions, GitLab CI, Kubernetes, GCP, Azure, AWS and saved CLI sessions. See the [default credentials guide](node/guides/default-credentials.md) for setup and optional AWS dependencies. Anonymous operations remain anonymous. Keep merchant secret keys server-side; customer and checkout credentials have their own scopes.

The refreshed generator supports nullable response fields, including nested resources. Generated response validation follows the pinned API schema, so a response that is missing a required field or has a value of the wrong type throws `UnexpectedResponseError`.

Generated operation coverage does not establish live backend acceptance. Shared HTTP fixtures exercise both clients without network requests. A published version doesn't mean that a Flint environment serves its pinned contract or that the version passed sandbox transaction testing.

## Development and releases

```sh
npm run setup       # Build the exact generator revision in sdk.lock.json
npm run profiles    # Derive retry and idempotency settings from spec/openapi.json
npm run diagnose    # Check the pinned contract and profiles
npm run generate    # Regenerate node/, php/, and root composer.json
npm run check       # Fail if committed packages differ from generation
npm run validate    # Validate packages and shared HTTP fixtures
npm test            # Install and test the npm and root Composer archives
```

Generation requires Node.js 22.14+, npm, Git, PHP 8.2+, Composer 2, and ZIP support. Full generation uses an 8-GiB Node heap; allow at least 10 GiB of process memory. Consumer SDKs do not need this generator heap setting.

Edit `sdk.json` and `spec/profiles/` for SDK configuration, except the retry and idempotency settings in `spec/profiles/full-common-sdk.json`: `npm run profiles` derives those from each operation's idempotency class in the export, and the other commands fail while they are stale. `spec/openapi.json` is an unmodified, checksummed upstream export. `sdk.lock.json` pins its upstream revision and the generator revision. Do not hand-edit generated files; `sdk-files.json` records their hashes. The root npm package is private; only `node/` is published to npm.

The root `composer.json` is generated from `php/composer.json` with relocated autoload paths and no hardcoded version. Packagist reads versions from this repository's `v*` tags. No PHP distribution mirror is needed.

This repository contains generated SDK distributions. Submit SDK fixes and improvements to [flint-pay/sdk-generator](https://github.com/flint-pay/sdk-generator), where changes can be regenerated into both packages. See [Contributing](CONTRIBUTING.md), [release setup and procedures](RELEASING.md) and [input provenance](spec/README.md).

Visit [Flint Pay’s developer docs](https://developers.withflintpay.com/) for API reference, integration guides, authentication and webhooks, including the [Node SDK guide](https://developers.withflintpay.com/docs/guides/node-sdk).

## License

Generated runtime code and the distribution use Apache-2.0. See [LICENSE](LICENSE).
