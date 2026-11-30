[API index](../REFERENCE.md) · [Models](../MODELS.md) · [Runtime guide](../RUNTIME.md)

# notificationContacts

### notificationContacts.create

Adds a pending contact and queues its confirmation email together. The confirmation link works for seven days. An address already on the list returns ALREADY_EXISTS with the existing contact and sends no email. A retry with the same Idempotency-Key returns the original contact without sending another email. Notification contacts are shared across live and all sandboxes. Changing them requires a live-mode credential or a Dashboard session in any selected environment. Test credentials fail with FORBIDDEN and reason live_mode_required.

`POST /v1/notification-contacts`

Signature: `create(array|Model $params, ?RequestOptions $options = null)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `body` | Required | [CreateNotificationContactRequestInput](../models/CreateNotificationContactRequestInput.md#createnotificationcontactrequestinput) | The request body for: Create a notification contact. |

Body model: [CreateNotificationContactRequestInput](../models/CreateNotificationContactRequestInput.md#createnotificationcontactrequestinput).

#### notificationContacts.create body fields

Field definitions: [shared fields](../models/CreateNotificationContactRequestInput.md#createnotificationcontactrequestinput).

#### Response

Returned payload: [NotificationContact](../models/NotificationContact.md#notificationcontact).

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

$result = $client->notificationContacts->create([
  'email' => 'orders@tidewateryoga.example',
  'order_emails' => 'daily_summary',
], new RequestOptions(idempotencyKey: $idempotencyKey));
```

[Complete runnable example](../examples/notificationContacts-create.php)

### notificationContacts.delete

Permanently deletes the contact and returns its final snapshot with status deleted. Flint stops emailing the address and invalidates any pending confirmation link. When no confirmed contact is left, Flint sends contact alerts, including disputes, failed payouts, and verification deadlines, to the merchant's owners and sends no new-order emails. Notification contacts are shared across live and all sandboxes. Changing them requires a live-mode credential or a Dashboard session in any selected environment. Test credentials fail with FORBIDDEN and reason live_mode_required.

`DELETE /v1/notification-contacts/{notification_contact_id}`

Signature: `delete(string|Model $notification_contact_id, array|Model|null $params = null, ?RequestOptions $options = null)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `notification_contact_id` | Required | string | Flint notification contact ID. Must be a valid ID with prefix ntc_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. |

#### Response

Returned payload: [NotificationContact](../models/NotificationContact.md#notificationcontact).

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

$result = $client->notificationContacts->delete('ntc_01KEZF7C005MC9B0Y6NM7HZDYE', [], new RequestOptions(idempotencyKey: $idempotencyKey));
```

[Complete runnable example](../examples/notificationContacts-delete.php)

### notificationContacts.get

Returns a notification contact. Expired pending contacts and deleted contacts return RESOURCE_NOT_FOUND. Notification contacts are shared across live and all sandboxes.

`GET /v1/notification-contacts/{notification_contact_id}`

Signature: `get(string|Model $notification_contact_id, array|Model|null $params = null, ?RequestOptions $options = null)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `notification_contact_id` | Required | string | Flint notification contact ID. Must be a valid ID with prefix ntc_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |

#### Response

Returned payload: [NotificationContact](../models/NotificationContact.md#notificationcontact).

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
$result = $client->notificationContacts->get('ntc_01KEZF7C005MC9B0Y6NM7HZDYE', [], new RequestOptions());
```

[Complete runnable example](../examples/notificationContacts-get.php)

### notificationContacts.list

Returns every notification contact. There are at most 20 contacts. Send no query parameters. Notification contacts are shared across live and all sandboxes. Default order: created_at ascending, then notification_contact_id ascending.

`GET /v1/notification-contacts`

Signature: `list(array|Model|null $params = null, ?RequestOptions $options = null)`

#### Request fields

Field definitions: [shared fields](authContext.md#request-fields).

#### Response

Returned payload: [NotificationContactListResponse](../models/NotificationContactListResponse.md#notificationcontactlistresponse).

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

#### Example

```php
$result = $client->notificationContacts->list([], new RequestOptions());
```

[Complete runnable example](../examples/notificationContacts-list.php)

### notificationContacts.sendConfirmation

Emails a new confirmation link for a pending contact. The previous link stops working and expires_at moves to seven days from now. Send no body or an empty object. A confirmed contact returns ACTION_NOT_ALLOWED. Each contact can receive one confirmation email every 60 seconds. Notification contacts are shared across live and all sandboxes. Changing them requires a live-mode credential or a Dashboard session in any selected environment. Test credentials fail with FORBIDDEN and reason live_mode_required.

`POST /v1/notification-contacts/{notification_contact_id}/send-confirmation`

Signature: `sendConfirmation(string|Model $notification_contact_id, array|Model|null $params = null, ?RequestOptions $options = null)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `notification_contact_id` | Required | string | Flint notification contact ID. Must be a valid ID with prefix ntc_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. |
| `body` | Optional | [SendNotificationContactConfirmationRequestInput](../models/SendNotificationContactConfirmationRequestInput.md#sendnotificationcontactconfirmationrequestinput) | The request body for: Send a notification contact confirmation. |

Body model: [SendNotificationContactConfirmationRequestInput](../models/SendNotificationContactConfirmationRequestInput.md#sendnotificationcontactconfirmationrequestinput).

#### Response

Returned payload: [NotificationContact](../models/NotificationContact.md#notificationcontact).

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

$result = $client->notificationContacts->sendConfirmation('ntc_01KEZF7C005MC9B0Y6NM7HZDYE', null, new RequestOptions(idempotencyKey: $idempotencyKey));
```

[Complete runnable example](../examples/notificationContacts-sendConfirmation.php)

### notificationContacts.update

Changes how often a contact receives new-order emails. A pending contact uses the setting after confirmation. Changes apply to new-order emails Flint has yet to send, including queued emails. Notification contacts are shared across live and all sandboxes. Changing them requires a live-mode credential or a Dashboard session in any selected environment. Test credentials fail with FORBIDDEN and reason live_mode_required.

`PATCH /v1/notification-contacts/{notification_contact_id}`

Signature: `update(string|Model $notification_contact_id, array|Model $params, ?RequestOptions $options = null)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `notification_contact_id` | Required | string | Flint notification contact ID. Must be a valid ID with prefix ntc_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `body` | Required | [UpdateNotificationContactRequestInput](../models/UpdateNotificationContactRequestInput.md#updatenotificationcontactrequestinput) | The request body for: Update a notification contact. minProperties: `1`. |

Body model: [UpdateNotificationContactRequestInput](../models/UpdateNotificationContactRequestInput.md#updatenotificationcontactrequestinput).

#### notificationContacts.update body fields

Field definitions: [shared fields](../models/UpdateNotificationContactRequestInput.md#updatenotificationcontactrequestinput).

#### Response

Returned payload: [NotificationContact](../models/NotificationContact.md#notificationcontact).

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

$result = $client->notificationContacts->update('ntc_01KEZF7C005MC9B0Y6NM7HZDYE', [
  'order_emails' => 'off',
], new RequestOptions(idempotencyKey: $idempotencyKey));
```

[Complete runnable example](../examples/notificationContacts-update.php)

