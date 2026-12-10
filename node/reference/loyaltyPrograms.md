[API index](../REFERENCE.md) · [Models](../MODELS.md) · [Runtime guide](../RUNTIME.md)

# loyaltyPrograms

### loyaltyPrograms.create

Creates the environment's loyalty program. A program starts active unless you send inactive. Archive any existing program before creating another.

`POST /v1/loyalty-programs`

Signature: `create(params: LoyaltyProgramsCreateParams, options?: RequestOptions<"merchant">)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `body` | Required | [CreateLoyaltyProgramRequestInput](../models/CreateLoyaltyProgramRequest.md#createloyaltyprogramrequest) | The request body for: Create a loyalty program. |

Body model: [CreateLoyaltyProgramRequestInput](../models/CreateLoyaltyProgramRequest.md#createloyaltyprogramrequest).

#### loyaltyPrograms.create body fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `automatic_enrollment_enabled` | Optional | boolean | Automatically enrolls an eligible customer on their first paid order. Default: `true`. |
| `earning_enabled` | Optional | boolean | Controls new order earning decisions. Existing earned points can still be taken back after refunds. Default: `true`. |
| `earning_rules` | Optional | Array of [LoyaltyEarningRuleCreateRequestInput](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest) | Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. Omit to start with an empty collection. maxItems: `20`. |
| `metadata` | Optional | [MetadataRequestInput](../models/MetadataRequestInput.md#metadatarequestinput) | Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. Caller-owned key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs. Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys starting with flint_ are reserved for Flint. maxProperties: `50`. Map values: minLength: `1`. maxLength: `4096`. |
| `name` | Required | string | Name of the program shown to buyers. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `255`. |
| `points_name` | Optional | [LoyaltyPointsNameRequestInput](../models/LoyaltyPointsNameRequestInput.md#loyaltypointsnamerequestinput) | Send the singular and plural names buyers will see. Default: `{"plural":"points","singular":"point"}`. The two names buyers will see for one point and for multiple points. |
| `redemption_enabled` | Optional | boolean | Allows new reward applications while the program is active. Default: `true`. |
| `status` | Optional | string | Set active to make the program available or inactive to pause it. Default: `"active"`. Values: `"active"`, `"inactive"`. |

#### Response

Returned payload: [LoyaltyProgram](../models/LoyaltyProgram.md#loyaltyprogram).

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

const result = await client.loyaltyPrograms.create({name: "example"}, { idempotencyKey: idempotencyKey });
```

[Complete runnable example](../examples/loyaltyPrograms-create.mjs)

### loyaltyPrograms.delete

Permanently archives an inactive program and freezes its members' balances. Their accounts stay readable. Existing holds still resolve. To pause an active program, set status to inactive first. A replacement program starts with no accounts.

`DELETE /v1/loyalty-programs/{loyalty_program_id}`

Signature: `delete(loyalty_program_id: InputValue<string>, params?: LoyaltyProgramsDeleteParams, options?: RequestOptions<"merchant">)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `loyalty_program_id` | Required | string | Flint loyalty resource ID. Must be a valid ID with prefix lyp_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. |
| `expected_version` | Optional | integer | Version last read by the caller. Format: `uint64`. minimum: `1`. maximum: `9007199254740991`. |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |

#### Response

Returned payload: [LoyaltyProgram](../models/LoyaltyProgram.md#loyaltyprogram).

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

const result = await client.loyaltyPrograms.delete("lyp_01KEZF7C0083JRQXG1X4BTTXX3", {}, { idempotencyKey: idempotencyKey });
```

[Complete runnable example](../examples/loyaltyPrograms-delete.mjs)

### loyaltyPrograms.get

Returns a program and its earning rules. Archived programs remain readable by ID.

`GET /v1/loyalty-programs/{loyalty_program_id}`

Signature: `get(loyalty_program_id: InputValue<string>, params?: LoyaltyProgramsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `loyalty_program_id` | Required | string | Flint loyalty resource ID. Must be a valid ID with prefix lyp_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |

#### Response

Returned payload: [LoyaltyProgram](../models/LoyaltyProgram.md#loyaltyprogram).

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
const result = await client.loyaltyPrograms.get("lyp_01KEZF7C0083JRQXG1X4BTTXX3", {}, {  });
```

[Complete runnable example](../examples/loyaltyPrograms-get.mjs)

### loyaltyPrograms.list

Lists loyalty programs. Archived programs appear only when status includes archived. Default order: created_at descending, then loyalty_program_id descending.

`GET /v1/loyalty-programs`

Signature: `list(params?: LoyaltyProgramsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `page_size` | Optional | integer | Maximum number of results to return, from 1 to 100. Defaults to 20. minimum: `1`. maximum: `100`. Default: `20`. |
| `page_token` | Optional | string | Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error. |
| `status` | Optional | Array of string or string | Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed. Items values: `"active"`, `"inactive"`, `"archived"`. Values: `"active"`, `"inactive"`, `"archived"`. |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |

#### Response

Returned payload: [LoyaltyProgramListResponse](../models/LoyaltyProgramListResponse.md#loyaltyprogramlistresponse).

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
const result = await client.loyaltyPrograms.list({}, {  });
```

[Complete runnable example](../examples/loyaltyPrograms-list.mjs)

### loyaltyPrograms.update

Edits settings, pauses or resumes the program, or replaces its earning rules. Send expected_version when replacing earning_rules. Pausing stops new earning and reward applications. Clawbacks and holds already taken still resolve.

`PATCH /v1/loyalty-programs/{loyalty_program_id}`

Signature: `update(loyalty_program_id: InputValue<string>, params: LoyaltyProgramsUpdateParams, options?: RequestOptions<"merchant">)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `loyalty_program_id` | Required | string | Flint loyalty resource ID. Must be a valid ID with prefix lyp_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `body` | Required | [UpdateLoyaltyProgramRequestInput](../models/UpdateLoyaltyProgramRequest.md#updateloyaltyprogramrequest) | The request body for: Update a loyalty program. minProperties: `1`. |

Body model: [UpdateLoyaltyProgramRequestInput](../models/UpdateLoyaltyProgramRequest.md#updateloyaltyprogramrequest).

#### loyaltyPrograms.update body fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `automatic_enrollment_enabled` | Optional | boolean | Automatically enrolls an eligible customer on their first paid order. |
| `earning_enabled` | Optional | boolean | Controls new order earning decisions. Existing earned points can still be taken back after refunds. |
| `earning_rules` | Optional | Array of [LoyaltyEarningRuleUpdateRequestInput](../models/LoyaltyEarningRuleUpdateRequest.md#loyaltyearningruleupdaterequest) | Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. Replaces the whole collection. Each rule you send replaces that rule in full. Keep a rule's ID to update it, omit the ID to add a rule, and leave out a rule to remove it. Send an empty array to remove every rule. Sending earning_rules requires expected_version. maxItems: `20`. |
| `expected_version` | Optional | integer | Version last read by the caller. Required when you send earning_rules. Format: `uint64`. minimum: `1`. |
| `metadata` | Optional | [MetadataPatchRequestInput](../models/MetadataPatchRequest.md#metadatapatchrequest) or null | Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. |
| `name` | Optional | string | Name of the program shown to buyers. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `255`. |
| `points_name` | Optional | [LoyaltyPointsNameRequestInput](../models/LoyaltyPointsNameRequestInput.md#loyaltypointsnamerequestinput) | Replaced as a whole: send both the singular and plural names. The two names buyers will see for one point and for multiple points. |
| `redemption_enabled` | Optional | boolean | Allows new reward applications while the program is active. |
| `status` | Optional | string | Set active to make the program available or inactive to pause it. Values: `"active"`, `"inactive"`. |

#### Response

Returned payload: [LoyaltyProgram](../models/LoyaltyProgram.md#loyaltyprogram).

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

const result = await client.loyaltyPrograms.update("lyp_01KEZF7C0083JRQXG1X4BTTXX3", {automatic_enrollment_enabled: true}, { idempotencyKey: idempotencyKey });
```

[Complete runnable example](../examples/loyaltyPrograms-update.mjs)

