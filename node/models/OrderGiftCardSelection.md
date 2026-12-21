[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderGiftCardSelection

A gift card available to pay an order, with its available balance and the last four characters of its code.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The card's available balance. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `available_money`: [field definitions](../models/OrderGiftCardSelection.md#ordergiftcardselectionavailable_money). |
| `gift_card_id` | Required | string | ID of the gift card selected for the order. Example: `"gc_01KEZF7C00RT1618WYBM1Y94CG"`. |
| `is_frozen` | Optional | boolean | Whether the card is frozen, by the merchant or by a dispute on a payment that funded it. A frozen card offers no value for a new payment, so available_money is zero. A reservation made before the freeze can still capture. Can be true when the selected card also needs its current code. Example: `false`. |
| `last4` | Required | string | Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again. |
| `requires_authorization` | Required | boolean | Whether the card's current code must be applied again before the order can use it. |
| `status` | Optional | string or null | Lifecycle status. Null when the customer who applied the card no longer owns it. Values: `"pending"`, `"active"`, `"frozen"`, `"closed"`, `null`. |

### OrderGiftCardSelection.available_money

The card's available balance. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

