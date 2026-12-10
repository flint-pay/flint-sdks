[API index](../REFERENCE.md) · [Models](../MODELS.md) · [Runtime guide](../RUNTIME.md)

# loyaltyRewards

### loyaltyRewards.create

Adds a reward to an active or inactive program. A program can have up to 50 active or inactive rewards.

`POST /v1/loyalty-rewards`

Signature: `create(params: LoyaltyRewardsCreateParams, options?: RequestOptions<"merchant">)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `body` | Required | [CreateLoyaltyRewardRequestInput](../models/CreateLoyaltyRewardRequest.md#createloyaltyrewardrequest) | The request body for: Create a loyalty reward. |

Body model: [CreateLoyaltyRewardRequestInput](../models/CreateLoyaltyRewardRequest.md#createloyaltyrewardrequest).

#### loyaltyRewards.create body fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `description` | Optional | string or null | Description shown to buyers. minLength: `1`. maxLength: `500`. |
| `discount` | Required | [LoyaltyRewardDiscountRequestInput](../models/LoyaltyRewardDiscountRequest.md#loyaltyrewarddiscountrequest) | Replaced as a whole: send every field you want to keep. If you omit discount_class, the new deal uses order. Omitted or null eligibility_rules leaves the deal open to all qualifying items or orders. |
| `loyalty_program_id` | Required | string | The program's Flint ID. minLength: `1`. pattern: `^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. |
| `metadata` | Optional | [MetadataRequestInput](../models/MetadataRequestInput.md#metadatarequestinput) | Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. Caller-owned key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs. Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys starting with flint_ are reserved for Flint. maxProperties: `50`. Map values: minLength: `1`. maxLength: `4096`. |
| `name` | Required | string | Name shown in the catalog and on an order's discount line. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `255`. |
| `points_cost` | Required | integer | Number of points required for this reward. Format: `int64`. minimum: `1`. maximum: `10000000`. |
| `status` | Optional | string | Set active to offer the reward or inactive to pause it. Default: `"active"`. Values: `"active"`, `"inactive"`. |
| `type` | Required | string | The reward's kind. Set on create. Values: `"discount"`. |

#### Response

Returned payload: [LoyaltyReward](../models/LoyaltyReward.md#loyaltyreward).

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

Idempotent: key automatic, [At least 24 hours. A retry with the same key and request within that window returns the original result instead of repeating it; afterwards the key may run as a new request retention](../RUNTIME.md#idempotency).

Authentication modes: `merchant`. [Credential setup](../RUNTIME.md#authentication).

#### Example

```typescript
// Persist this key with the action before sending; reuse it for every resubmission.
const idempotencyKey = crypto.randomUUID();

const result = await client.loyaltyRewards.create({loyalty_program_id: "lyp_01KEZF7C0083JRQXG1X4BTTXX3", name: "example", points_cost: 1, type: "discount", discount: {application_method: {type: "percent_off", percent_off: 1}}}, { idempotencyKey: idempotencyKey });
```

[Complete runnable example](../examples/loyaltyRewards-create.mjs)

### loyaltyRewards.delete

Permanently retires a reward from the catalog. Discounts already on orders keep the deal and points cost recorded when the reward was applied.

`DELETE /v1/loyalty-rewards/{loyalty_reward_id}`

Signature: `delete(loyalty_reward_id: InputValue<string>, params?: LoyaltyRewardsDeleteParams, options?: RequestOptions<"merchant">)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `loyalty_reward_id` | Required | string | Flint loyalty resource ID. Must be a valid ID with prefix lyr_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. |
| `expected_version` | Optional | integer | Version last read by the caller. Format: `uint64`. minimum: `1`. maximum: `9007199254740991`. |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |

#### Response

Returned payload: [LoyaltyReward](../models/LoyaltyReward.md#loyaltyreward).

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

Idempotent: key automatic, [At least 24 hours. A retry with the same key and request within that window returns the original result instead of repeating it; afterwards the key may run as a new request retention](../RUNTIME.md#idempotency).

Authentication modes: `merchant`. [Credential setup](../RUNTIME.md#authentication).

#### Example

```typescript
// Persist this key with the action before sending; reuse it for every resubmission.
const idempotencyKey = crypto.randomUUID();

const result = await client.loyaltyRewards.delete("lyr_01KEZF7C00GZKT1QDMQAHRE08N", {}, { idempotencyKey: idempotencyKey });
```

[Complete runnable example](../examples/loyaltyRewards-delete.mjs)

### loyaltyRewards.get

Returns the current reward settings. Archived rewards remain readable by ID.

`GET /v1/loyalty-rewards/{loyalty_reward_id}`

Signature: `get(loyalty_reward_id: InputValue<string>, params?: LoyaltyRewardsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `loyalty_reward_id` | Required | string | Flint loyalty resource ID. Must be a valid ID with prefix lyr_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |

#### Response

Returned payload: [LoyaltyReward](../models/LoyaltyReward.md#loyaltyreward).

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
const result = await client.loyaltyRewards.get("lyr_01KEZF7C00GZKT1QDMQAHRE08N", {}, {  });
```

[Complete runnable example](../examples/loyaltyRewards-get.mjs)

### loyaltyRewards.list

Lists rewards across programs. Filter by program ID or status. Archived rewards appear only when status includes archived. Default order: created_at descending, then loyalty_reward_id descending.

`GET /v1/loyalty-rewards`

Signature: `list(params?: LoyaltyRewardsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `page_size` | Optional | integer | Maximum number of results to return, from 1 to 100. Defaults to 20. minimum: `1`. maximum: `100`. Default: `20`. |
| `page_token` | Optional | string | Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error. |
| `loyalty_program_id` | Optional | string | Exact loyalty program ID. pattern: `^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. |
| `status` | Optional | Array of string or string | Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed. Items values: `"active"`, `"inactive"`, `"archived"`. Values: `"active"`, `"inactive"`, `"archived"`. |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |

#### Response

Returned payload: [LoyaltyRewardListResponse](../models/LoyaltyRewardListResponse.md#loyaltyrewardlistresponse).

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
const result = await client.loyaltyRewards.list({}, {  });
```

[Complete runnable example](../examples/loyaltyRewards-list.mjs)

### loyaltyRewards.update

Edits an active or inactive reward on an unarchived program. Send expected_version when replacing the whole discount. Changing a reward leaves discounts already on orders as they were when applied.

`PATCH /v1/loyalty-rewards/{loyalty_reward_id}`

Signature: `update(loyalty_reward_id: InputValue<string>, params: LoyaltyRewardsUpdateParams, options?: RequestOptions<"merchant">)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `loyalty_reward_id` | Required | string | Flint loyalty resource ID. Must be a valid ID with prefix lyr_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `body` | Required | [UpdateLoyaltyRewardRequestInput](../models/UpdateLoyaltyRewardRequest.md#updateloyaltyrewardrequest) | The request body for: Update a loyalty reward. minProperties: `1`. |

Body model: [UpdateLoyaltyRewardRequestInput](../models/UpdateLoyaltyRewardRequest.md#updateloyaltyrewardrequest).

#### loyaltyRewards.update body fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `description` | Optional | string or null | Description shown to buyers. Send null to clear it. minLength: `1`. maxLength: `500`. |
| `discount` | Optional | [LoyaltyRewardDiscountRequestInput](../models/LoyaltyRewardDiscountRequest.md#loyaltyrewarddiscountrequest) | Replaced as a whole: send every field you want to keep. If you omit discount_class, the new deal uses order. Omitted or null eligibility_rules leaves the deal open to all qualifying items or orders. |
| `expected_version` | Optional | integer | Version last read by the caller. Required when you send discount. Format: `uint64`. minimum: `1`. |
| `metadata` | Optional | [MetadataPatchRequestInput](../models/MetadataPatchRequest.md#metadatapatchrequest) or null | Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. |
| `name` | Optional | string | Name shown in the catalog and on an order's discount line. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `255`. |
| `points_cost` | Optional | integer | Number of points required for this reward. Format: `int64`. minimum: `1`. maximum: `10000000`. |
| `status` | Optional | string | Set active to offer the reward or inactive to pause it. Values: `"active"`, `"inactive"`. |

#### Response

Returned payload: [LoyaltyReward](../models/LoyaltyReward.md#loyaltyreward).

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

Idempotent: key automatic, [At least 24 hours. A retry with the same key and request within that window returns the original result instead of repeating it; afterwards the key may run as a new request retention](../RUNTIME.md#idempotency).

Authentication modes: `merchant`. [Credential setup](../RUNTIME.md#authentication).

#### Example

```typescript
// Persist this key with the action before sending; reuse it for every resubmission.
const idempotencyKey = crypto.randomUUID();

const result = await client.loyaltyRewards.update("lyr_01KEZF7C00GZKT1QDMQAHRE08N", {description: "example"}, { idempotencyKey: idempotencyKey });
```

[Complete runnable example](../examples/loyaltyRewards-update.mjs)

