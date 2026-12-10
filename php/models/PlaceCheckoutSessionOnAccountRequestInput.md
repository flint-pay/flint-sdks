[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PlaceCheckoutSessionOnAccountRequestInput

The request body for: Place checkout session on account.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `expected_outstanding_money` | Optional | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | The outstanding amount the buyer approved. If the amount or currency has changed, refresh the order before trying again. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `expected_version` | Optional | integer | Apply the placement only if the checkout session still has this version. Format: `int64`. minimum: `1`. |
| `po_number` | Optional | string | The buyer's purchase order number. Omit it to use the checkout's po_number custom field answer, if present. minLength: `1`. maxLength: `255`. |

