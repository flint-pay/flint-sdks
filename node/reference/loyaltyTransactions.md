[API index](../REFERENCE.md) · [Models](../MODELS.md) · [Runtime guide](../RUNTIME.md)

# loyaltyTransactions

### loyaltyTransactions.create

Posts a signed points change to an account. A redemption or a negative adjustment can use only available points. An earn reversal can take the balance below zero. Reuse the same Idempotency-Key when retrying this posting.

`POST /v1/loyalty-transactions`

Signature: `create(params: LoyaltyTransactionsCreateParams, options: _SdkRequiredIdempotency<RequestOptions<"merchant">>)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `body` | Required | [CreateLoyaltyTransactionRequestInput](../models/CreateLoyaltyTransactionRequest.md#createloyaltytransactionrequest) | The request body for: Post a loyalty transaction. |

Body model: [CreateLoyaltyTransactionRequestInput](../models/CreateLoyaltyTransactionRequest.md#createloyaltytransactionrequest).

#### loyaltyTransactions.create body fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `description` | Optional | string or null | Description shown to the buyer. Flint trims surrounding whitespace. Supply 1 to 255 characters after trimming, or send null to leave the description empty. minLength: `1`. maxLength: `255`. |
| `loyalty_account_id` | Required | string | The Flint ID of the account. minLength: `1`. pattern: `^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. |
| `loyalty_reward_id` | Optional | string or null | Reward ID for a redemption or redemption reversal. Use a reward from the account's program. Omit or send null to leave the posting unlinked. minLength: `1`. pattern: `^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. |
| `metadata` | Optional | [MetadataRequestInput](../models/MetadataRequestInput.md#metadatarequestinput) | Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. Caller-owned key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs. Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys starting with flint_ are reserved for Flint. maxProperties: `50`. Map values: minLength: `1`. maxLength: `4096`. |
| `order_id` | Optional | string or null | Order ID in this merchant environment. Labels the posting without affecting order earning. Omit or send null to leave the posting unlinked. minLength: `1`. pattern: `^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. |
| `points` | Required | integer | Positive for earn and redeem_reversal, negative for earn_reversal and redeem, and either sign for adjustment. Zero is invalid. Format: `int64`. minimum: `-10000000`. maximum: `10000000`. |
| `transaction_type` | Required | string | The kind of posting. Forfeiture is recorded by Flint when an account closes. Values: `"earn"`, `"earn_reversal"`, `"redeem"`, `"redeem_reversal"`, `"adjustment"`. |

#### Response

Returned payload: [LoyaltyTransaction](../models/LoyaltyTransaction.md#loyaltytransaction).

#### Errors

| Status | Error class |
| --- | --- |
| 400 | InvalidRequestError |
| 401 | AuthenticationError |
| 403 | PermissionError |
| 404 | NotFoundError |
| 409 | ConflictError |
| 413 | ApiError |
| 415 | ApiError |
| 429 | RateLimitError |
| 500 | ServerError |
| 503 | ServerError |

Other failures: [runtime error reference](../RUNTIME.md#error-reference).

#### Request behavior

Attempt limit: 3; retry statuses: 429, 500, 502, 503, 504; transport retries: enabled. See [retries and idempotency](../RUNTIME.md#retries-and-idempotency).

Complete body and metadata: lastResponse. See [response modes](../RUNTIME.md#responses-and-errors).

Idempotent: key required, [As long as the command's effects exist. The key is the command's durable identity: save it before the first attempt and reuse it to retry or recover. Never reuse it for a new business intent retention](../RUNTIME.md#idempotency).

Authentication modes: `merchant`. [Credential setup](../RUNTIME.md#authentication).

#### Example

```typescript
// Persist this key with the action before sending; reuse it for every resubmission.
const idempotencyKey = crypto.randomUUID();

const result = await client.loyaltyTransactions.create({loyalty_account_id: "lya_01KEZF7C00RBTT7GJAWBT2GDH2", points: 42, transaction_type: "earn"}, { idempotencyKey: idempotencyKey });
```

[Complete runnable example](../examples/loyaltyTransactions-create.mjs)

### loyaltyTransactions.get

Returns a posted points change by ID.

`GET /v1/loyalty-transactions/{loyalty_transaction_id}`

Signature:

```typescript
get(loyalty_transaction_id: InputValue<string>,
 params?: LoyaltyTransactionsGetParams,
 options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>)
```

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `loyalty_transaction_id` | Required | string | Flint loyalty resource ID. Must be a valid ID with prefix lyt_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |

#### Response

Returned payload: [LoyaltyTransaction](../models/LoyaltyTransaction.md#loyaltytransaction).

#### Errors

| Status | Error class |
| --- | --- |
| 400 | InvalidRequestError |
| 401 | AuthenticationError |
| 403 | PermissionError |
| 404 | NotFoundError |
| 409 | ConflictError |
| 429 | RateLimitError |
| 500 | ServerError |
| 503 | ServerError |

Other failures: [runtime error reference](../RUNTIME.md#error-reference).

#### Request behavior

Attempt limit: 3; retry statuses: 429, 500, 502, 503, 504; transport retries: enabled. See [retries and idempotency](../RUNTIME.md#retries-and-idempotency).

Complete body and metadata: lastResponse. See [response modes](../RUNTIME.md#responses-and-errors).

Authentication modes: `merchant`. [Credential setup](../RUNTIME.md#authentication).

#### Example

```typescript
const result = await client.loyaltyTransactions.get("lyt_01KEZF7C00T5DD31YDX4MD4FSK", {}, {  });
```

[Complete runnable example](../examples/loyaltyTransactions-get.mjs)

### loyaltyTransactions.list

Lists the immutable ledger, newest first. Filter by account, customer, order, transaction type, origin, or creation time. Default order: created_at descending, then loyalty_transaction_id descending.

`GET /v1/loyalty-transactions`

Signature: `list(params?: LoyaltyTransactionsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `page_size` | Optional | integer | Maximum number of results to return, from 1 to 100. Defaults to 20. minimum: `1`. maximum: `100`. Default: `20`. |
| `page_token` | Optional | string | Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error. |
| `loyalty_account_id` | Optional | string | Exact loyalty account ID. pattern: `^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. |
| `order_id` | Optional | string | Exact order ID. pattern: `^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. |
| `transaction_type` | Optional | Array of string or string | Match any supplied transaction type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed. Items values: `"earn"`, `"earn_reversal"`, `"redeem"`, `"redeem_reversal"`, `"adjustment"`, `"forfeiture"`. Values: `"earn"`, `"earn_reversal"`, `"redeem"`, `"redeem_reversal"`, `"adjustment"`, `"forfeiture"`. |
| `origin` | Optional | Array of string or string | Match any supplied transaction origin. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed. Items values: `"program"`, `"api"`. Values: `"program"`, `"api"`. |
| `created_after` | Optional | string | Inclusive lower bound on created_at. Format: `date-time`. |
| `created_before` | Optional | string | Exclusive upper bound on created_at. Format: `date-time`. |
| `customer_id` | Optional | string | Exact customer ID. pattern: `^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |

#### Response

Returned payload: [LoyaltyTransactionListResponse](../models/LoyaltyTransactionListResponse.md#loyaltytransactionlistresponse).

#### Errors

| Status | Error class |
| --- | --- |
| 400 | InvalidRequestError |
| 401 | AuthenticationError |
| 403 | PermissionError |
| 409 | ConflictError |
| 429 | RateLimitError |
| 500 | ServerError |
| 503 | ServerError |

Other failures: [runtime error reference](../RUNTIME.md#error-reference).

#### Request behavior

Attempt limit: 3; retry statuses: 429, 500, 502, 503, 504; transport retries: enabled. See [retries and idempotency](../RUNTIME.md#retries-and-idempotency).

Complete body and metadata: lastResponse. See [response modes](../RUNTIME.md#responses-and-errors).

Authentication modes: `merchant`. [Credential setup](../RUNTIME.md#authentication).

Pagination: `listItems`, `listPages`. [Canonical pagination example](../RUNTIME.md#pagination-and-polling).

#### Example

```typescript
const result = await client.loyaltyTransactions.list({}, {  });
```

[Complete runnable example](../examples/loyaltyTransactions-list.mjs)

