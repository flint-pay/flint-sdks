[API index](../REFERENCE.md) · [Models](../MODELS.md) · [Runtime guide](../RUNTIME.md)

# imports

### imports.cancel

Stops a draft, pending, or processing import. Writes already in progress can finish before cancellation takes effect. The import can remain processing while the current entry records opening stock. Created records stay. Pending entries become canceled.

`POST /v1/imports/{import_id}/cancel`

Signature: `cancel(string|Model $import_id, array|Model|null $params = null, ?RequestOptions $options = null)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `import_id` | Required | string | Flint import ID. Must be a valid ID with prefix imp_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `body` | Optional | object | maxProperties: `0`. |

Body shape: object.

#### Response

Returned payload: [Import](../models/ImportCanceledEventDataObject.md#importcanceledeventdataobject).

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

```php
// Persist this key with the action before sending; reuse it for every resubmission.
$idempotencyKey = bin2hex(random_bytes(16));

$result = $client->imports->cancel('imp_01KEZF7C001SNC628JC5FXZ3KT', null, new RequestOptions(idempotencyKey: $idempotencyKey));
```

[Complete runnable example](../examples/imports-cancel.php)

### imports.create

Creates a draft import for the authenticated environment. Add entries to the draft, then start it. An environment can have up to five unfinished imports.

`POST /v1/imports`

Signature: `create(array|Model $params, ?RequestOptions $options = null)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `body` | Required | [CreateImportRequestInput](../models/CreateImportRequestInput.md#createimportrequestinput) | The request body for: Create an import. |

Body model: [CreateImportRequestInput](../models/CreateImportRequestInput.md#createimportrequestinput).

#### imports.create body fields

Field definitions: [shared fields](../models/CreateImportRequestInput.md#createimportrequestinput).

#### Response

Returned payload: [Import](../models/ImportCanceledEventDataObject.md#importcanceledeventdataobject).

#### Errors

| Status | Error class |
| --- | --- |
| 400 | InvalidRequestError |
| 401 | AuthenticationError |
| 403 | PermissionError |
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

```php
// Persist this key with the action before sending; reuse it for every resubmission.
$idempotencyKey = bin2hex(random_bytes(16));

$result = $client->imports->create([
  'import_type' => 'customers',
  'name' => 'customers.csv',
  'send_webhook_events' => true,
], new RequestOptions(idempotencyKey: $idempotencyKey));
```

[Complete runnable example](../examples/imports-create.php)

### imports.createEntries

Adds up to 1,000 entries to a draft, with a 2 MiB request limit and 512 KiB per entry. A key for an existing record returns existing. Gift card keys still match closed cards. Send the record to validate, or send rejection to record a client-rejected row as failed immediately. Each import can keep up to 50,000 client-rejected rows in addition to its regular entry limit. Read the returned status and error for each entry before starting.

`POST /v1/imports/{import_id}/entries`

Signature: `createEntries(string|Model $import_id, array|Model $params, ?RequestOptions $options = null)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `import_id` | Required | string | Flint import ID. Must be a valid ID with prefix imp_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `body` | Required | [CreateImportEntriesRequestInput](../models/CreateImportEntriesRequestInput.md#createimportentriesrequestinput) | A batch of entries to add to a draft import. |

Body model: [CreateImportEntriesRequestInput](../models/CreateImportEntriesRequestInput.md#createimportentriesrequestinput).

#### imports.createEntries with `import_type: "customers"`

The `customers` variant of `CreateImportEntriesRequest`.

Body model: [CreateCustomerImportEntriesRequestInput](../models/CreateCustomerImportEntriesRequestInput.md#createcustomerimportentriesrequestinput).

#### imports.createEntries with `import_type: "products"`

The `products` variant of `CreateImportEntriesRequest`.

Body model: [CreateProductImportEntriesRequestInput](../models/CreateProductImportEntriesRequestInput.md#createproductimportentriesrequestinput).

#### imports.createEntries with `import_type: "gift_cards"`

The `gift_cards` variant of `CreateImportEntriesRequest`.

Body model: [CreateGiftCardImportEntriesRequestInput](../models/CreateGiftCardImportEntriesRequestInput.md#creategiftcardimportentriesrequestinput).

#### Response

Returned payload: [CreateImportEntriesResult](../models/CreateImportEntriesResult.md#createimportentriesresult).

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

```php
// Persist this key with the action before sending; reuse it for every resubmission.
$idempotencyKey = bin2hex(random_bytes(16));

$result = $client->imports->createEntries('imp_01KEZF7C001SNC628JC5FXZ3KT', [
  'entries' => [
    (object) [
      'key' => 'example',
      'customer' => (object) [],
    ],
  ],
  'import_type' => 'customers',
], new RequestOptions(idempotencyKey: $idempotencyKey));
```

[Complete runnable example](../examples/imports-createEntries.php)

### imports.get

Returns the current status and counts. Queued imports, processing imports, and imports with removal in progress include Retry-After with a value of 2.

`GET /v1/imports/{import_id}`

Signature: `get(string|Model $import_id, array|Model|null $params = null, ?RequestOptions $options = null)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `import_id` | Required | string | Flint import ID. Must be a valid ID with prefix imp_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |

#### Response

Returned payload: [Import](../models/ImportCanceledEventDataObject.md#importcanceledeventdataobject).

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

```php
$result = $client->imports->get('imp_01KEZF7C001SNC628JC5FXZ3KT', [], new RequestOptions());
```

[Complete runnable example](../examples/imports-get.php)

### imports.list

Lists imports by creation time, newest first. For Dashboard sessions, an unfiltered request returns only the types the merchant role can read. API keys and OAuth credentials must have read access to every supported type for an unfiltered request. Use idempotency_key for an exact recovery read in the creating namespace. Default order: created_at descending, then import_id descending.

`GET /v1/imports`

Signature: `list(array|Model|null $params = null, ?RequestOptions $options = null)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `page_size` | Optional | integer | Maximum number of results to return, from 1 to 100. Defaults to 20. minimum: `1`. maximum: `100`. Default: `20`. |
| `page_token` | Optional | string | Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error. |
| `import_type` | Optional | Array of string or string | Return any of these import types. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed. Items values: `"customers"`, `"products"`, `"gift_cards"`. Values: `"customers"`, `"products"`, `"gift_cards"`. |
| `status` | Optional | Array of string or string | Return any of these import statuses. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed. Items values: `"draft"`, `"pending"`, `"processing"`, `"completed"`, `"canceled"`, `"expired"`. Values: `"draft"`, `"pending"`, `"processing"`, `"completed"`, `"canceled"`, `"expired"`. |
| `created_after` | Optional | string | Exclusive lower bound on created_at. Format: `date-time`. |
| `created_before` | Optional | string | Exclusive upper bound on created_at. Format: `date-time`. |
| `idempotency_key` | Optional | string | Filter by the Idempotency-Key sent when you created the import, after trimming surrounding whitespace. Matching is exact and case-sensitive within your caller namespace. Returns the import's current status and counts. minLength: `1`. maxLength: `255`. pattern: `^[^\x00\r\n]*[^\x00\t\n\v\f\r ][^\x00\r\n]*$`. |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |

#### Response

Returned payload: [ImportListResponse](../models/ImportListResponse.md#importlistresponse).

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

```php
$result = $client->imports->list([], new RequestOptions());
```

[Complete runnable example](../examples/imports-list.php)

### imports.listEntries

Lists an import's entries in submission order. Each entry contains its current result and omits the submitted object. Default order: position ascending, then import_entry_id ascending.

`GET /v1/imports/{import_id}/entries`

Signature: `listEntries(string|Model $import_id, array|Model|null $params = null, ?RequestOptions $options = null)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `import_id` | Required | string | Flint import ID. Must be a valid ID with prefix imp_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. |
| `page_size` | Optional | integer | Maximum number of results to return, from 1 to 100. Defaults to 20. minimum: `1`. maximum: `100`. Default: `20`. |
| `page_token` | Optional | string | Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error. |
| `status` | Optional | Array of string or string | Return entries in any of these statuses. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed. Items values: `"pending"`, `"succeeded"`, `"failed"`, `"canceled"`. Values: `"pending"`, `"succeeded"`, `"failed"`, `"canceled"`. |
| `outcome` | Optional | Array of string or string | Return entries with any of these outcomes. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed. Items values: `"created"`, `"existing"`. Values: `"created"`, `"existing"`. |
| `removal_status` | Optional | Array of string or string | Return entries with any of these removal results. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed. Items values: `"removed"`, `"kept"`. Values: `"removed"`, `"kept"`. |
| `key` | Optional | string | Match the source key byte for byte. minLength: `1`. maxLength: `255`. |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |

#### Response

Returned payload: [ImportEntryListResponse](../models/ImportEntryListResponse.md#importentrylistresponse).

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

Pagination: `listEntriesItems`, `listEntriesPages`. [Canonical pagination example](../RUNTIME.md#pagination-and-polling).

#### Example

```php
$result = $client->imports->listEntries('imp_01KEZF7C001SNC628JC5FXZ3KT', [], new RequestOptions());
```

[Complete runnable example](../examples/imports-listEntries.php)

### imports.removeRecords

Starts removal from a completed or canceled product or customer import. Flint archives eligible products and approves eligible customers for erasure without emailing buyers. Customers with payment profiles and records with commerce history or other blockers stay. Poll GET /v1/imports/{import_id} until removal_status is completed, then filter the entries by removal_status to inspect the results. Calling during removal returns the current progress. Call again after it completes to recheck kept records.

`POST /v1/imports/{import_id}/remove-records`

Signature: `removeRecords(string|Model $import_id, array|Model|null $params = null, ?RequestOptions $options = null)`

#### Request fields

Field definitions: [shared fields](#request-fields).

Body shape: object.

#### Response

Returned payload: [Import](../models/ImportCanceledEventDataObject.md#importcanceledeventdataobject).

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

```php
// Persist this key with the action before sending; reuse it for every resubmission.
$idempotencyKey = bin2hex(random_bytes(16));

$result = $client->imports->removeRecords('imp_01KEZF7C001SNC628JC5FXZ3KT', null, new RequestOptions(idempotencyKey: $idempotencyKey));
```

[Complete runnable example](../examples/imports-removeRecords.php)

### imports.start

Starts a draft with at least one entry. A gift card import waits for approval when its pending value exceeds the available capacity. Queued imports include Retry-After with a value of 2.

`POST /v1/imports/{import_id}/start`

Signature: `start(string|Model $import_id, array|Model|null $params = null, ?RequestOptions $options = null)`

#### Request fields

Field definitions: [shared fields](#request-fields).

Body shape: object.

#### Response

Returned payload: [Import](../models/ImportCanceledEventDataObject.md#importcanceledeventdataobject).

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

```php
// Persist this key with the action before sending; reuse it for every resubmission.
$idempotencyKey = bin2hex(random_bytes(16));

$result = $client->imports->start('imp_01KEZF7C001SNC628JC5FXZ3KT', null, new RequestOptions(idempotencyKey: $idempotencyKey));
```

[Complete runnable example](../examples/imports-start.php)

