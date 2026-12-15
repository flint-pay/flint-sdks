[API index](../REFERENCE.md) · [Models](../MODELS.md) · [Runtime guide](../RUNTIME.md)

# refundPreviews

### refundPreviews.create

Estimates how much an order refund would return to the original payment and gift cards, and how much each selected line contributes. Send an order_id and refund_type amount or targets, with the matching fields. This estimate holds no refundable balance.

`POST /v1/refund-previews`

Signature: `create(array|Model $params, ?RequestOptions $options = null)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `body` | Required | [OrderRefundPreviewRequestInput](../models/OrderRefundPreviewRequestInput.md#orderrefundpreviewrequestinput) | An order refund to estimate before creating it. |

Body model: [OrderRefundPreviewRequestInput](../models/OrderRefundPreviewRequestInput.md#orderrefundpreviewrequestinput).

#### refundPreviews.create body fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValueInput](../models/DeliveryPreviewResponseDataDeliveryOptionsLineItemsItemVariantGiftCardPurchaseFaceValueMoney.md#deliverypreviewresponsedatadeliveryoptionslineitemsitemvariantgiftcardpurchasefacevaluemoney) | The total to refund. Required for amount refunds and omitted for targets refunds. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `charges` | Optional | Array of [RefundChargeInput](../models/RefundChargeInput.md#refundchargeinput) | Order charges to refund. For a targets refund, send at least one line item or charge. Omit for amount refunds. |
| `line_items` | Optional | Array of [OrderRefundPreviewLineInput](../models/OrderRefundPreviewLineInput.md#orderrefundpreviewlineinput) | Order lines to refund. For a targets refund, send at least one line item or charge. Omit for amount refunds. |
| `order_id` | Required | string | ID of the order to refund. minLength: `1`. |
| `refund_type` | Required | string | How you specify what to refund. Values: `"amount"`, `"targets"`. |

#### Response

Returned payload: [OrderRefundPreview](../models/OrderRefundPreview.md#orderrefundpreview).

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
$result = $client->refundPreviews->create([
  'order_id' => 'ord_01KEZF7C0054GQKJ142A8X367A',
  'refund_type' => 'amount',
], new RequestOptions());
```

[Complete runnable example](../examples/refundPreviews-create.php)

