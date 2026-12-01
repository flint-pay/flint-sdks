[API index](../REFERENCE.md) · [Models](../MODELS.md) · [Runtime guide](../RUNTIME.md)

# pricePreviews

### pricePreviews.create

Prices each variant and quantity independently for a catalog or cart page. Omit customer_id to use the variants' default schedules. Prices exclude modifiers, promotions, tax, and delivery. Previewing a price does not reserve inventory or create an order.

`POST /v1/price-previews`

Signature: `create(array|Model $params, ?RequestOptions $options = null)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `body` | Required | [CreatePricePreviewRequestInput](../models/CreatePricePreviewRequestInput.md#createpricepreviewrequestinput) | Catalog lines to price for an optional customer. |

Body model: [CreatePricePreviewRequestInput](../models/CreatePricePreviewRequestInput.md#createpricepreviewrequestinput).

#### pricePreviews.create body fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `customer_id` | Optional | string | Customer whose prices to use. Omit to use the variants' default schedules. minLength: `1`. |
| `line_items` | Required | Array of [PricePreviewLineRequestInput](../models/PricePreviewLineRequestInput.md#pricepreviewlinerequestinput) | Catalog variant lines to price independently. Repeated variant IDs are allowed. minItems: `1`. maxItems: `100`. |

#### Response

Returned payload: [PricePreview](../models/PricePreview.md#pricepreview).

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

Attempt limit: 1; retry statuses: none; transport retries: disabled. See [retries and idempotency](../RUNTIME.md#retries-and-idempotency).

Complete body and metadata: lastResponse. See [response modes](../RUNTIME.md#responses-and-errors).

Authentication modes: `merchant`. [Credential setup](../RUNTIME.md#authentication).

#### Example

```php
$result = $client->pricePreviews->create([
  'customer_id' => 'cus_01KF6WN36096Q14DR9GPQY77ZX',
  'line_items' => [
    (object) [
      'quantity' => 12,
      'variant_id' => 'var_01KF6WM5S9T0Y2B4PV3D1X8ZQC',
    ],
  ],
], new RequestOptions());
```

[Complete runnable example](../examples/pricePreviews-create.php)

