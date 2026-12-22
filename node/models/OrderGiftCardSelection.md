[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderGiftCardSelection

A gift card available to pay an order, with its available balance and the last four characters of its code.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The card's available balance. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `available_money`: [field definitions](../models/OrderGiftCardSelection.md#ordergiftcardselectionavailable_money). |
| `gift_card_id` | Required | string | ID of the gift card selected for the order. Example: `"gc_01KEZF7C00RT1618WYBM1Y94CG"`. |
| `is_frozen` | Conditional | boolean | Retained gift card selection recorded before lifecycle status was available. False leaves the card's lifecycle status unknown. |
| `last4` | Required | string | Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again. |
| `requires_authorization` | Required | boolean | Whether the card's current code must be applied again before the order can use it. |
| `status` | Conditional | string or null | Where the card is in its lifecycle. Only an `active` card offers value: a `frozen` card, frozen by the merchant or by a dispute on a payment that funded it, and a `closed` card have an available_money of zero, though a frozen card's value stays on it. A reservation made before a freeze can still capture. Can be `frozen` when the selected card also needs its current code. `null` when the card no longer belongs to the customer who applied it. Apply the card's current code again. Example: `"active"`. Values: `"pending"`, `"active"`, `"frozen"`, `"closed"`, `null`. |

### OrderGiftCardSelection variant 1

oneOf Recorded status.

- Required: `status`.
- Optional: `is_frozen`.

### OrderGiftCardSelection variant 2

oneOf Historical frozen flag.

- Required: `is_frozen`.
- Optional: `status`.

### OrderGiftCardSelection variant 3

oneOf Historical selection without status.

- Condition: not (at least one(present(`status`); present(`is_frozen`))).
- Optional: `is_frozen`, `status`.

### OrderGiftCardSelection.available_money

The card's available balance. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

