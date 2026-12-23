[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderGiftCardSelectionPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The card's available balance. `available_money`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributes.md#ordergiftcardselectionpreviousattributesavailable_money). |
| `gift_card_id` | Optional | string or null | ID of the gift card selected for the order. `gift_card_id`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributes.md#ordergiftcardselectionpreviousattributesgift_card_id). |
| `is_frozen` | Optional | boolean or null | Frozen flag on retained selections recorded before lifecycle status was available. False leaves the card's lifecycle status unknown. Earlier selections omit both this flag and status. `is_frozen`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributes.md#ordergiftcardselectionpreviousattributesis_frozen). |
| `last4` | Optional | string or null | Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again. `last4`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributes.md#ordergiftcardselectionpreviousattributeslast4). |
| `requires_authorization` | Optional | boolean or null | Whether the card's current code must be applied again before the order can use it. `requires_authorization`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributes.md#ordergiftcardselectionpreviousattributesrequires_authorization). |
| `status` | Optional | string or null | Where the card is in its lifecycle. Only an `active` card offers value: a `frozen` card, frozen by the merchant or by a dispute on a payment that funded it, and a `closed` card have an available_money of zero, though a frozen card's value stays on it. A reservation made before a freeze can still capture. Can be `frozen` when the selected card also needs its current code. Retained selections recorded before lifecycle status was available can omit this field. `null` when the card no longer belongs to the customer who applied it. Apply the card's current code again. Values: `"pending"`, `"active"`, `"frozen"`, `"closed"`, `null`. `status`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributes.md#ordergiftcardselectionpreviousattributesstatus). |

### OrderGiftCardSelectionPreviousAttributes.available_money

The card's available balance.

Field definitions: [shared fields](PromotionRuleValuePreviousAttributes.md#promotionrulevaluepreviousattributes).

### OrderGiftCardSelectionPreviousAttributes.available_money variant 1

anyOf MoneyValuePreviousAttributes.

- Optional: `amount`, `currency`.

### OrderGiftCardSelectionPreviousAttributes.available_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. The card's available balance. 

### OrderGiftCardSelectionPreviousAttributes.available_money variant 1.amount

Declared alternatives: [BalanceReservePreviousAttributes.reserved_money variant 1.amount](../models/BalanceReservePreviousAttributes.md#balancereservepreviousattributesreserved_money-variant-1amount).

### OrderGiftCardSelectionPreviousAttributes.available_money variant 1.currency

Declared alternatives: [BalanceReservePolicyFixedPreviousAttributes.amount_money variant 1.currency](../models/BalanceReservePolicyFixedPreviousAttributes.md#balancereservepolicyfixedpreviousattributesamount_money-variant-1currency).

### OrderGiftCardSelectionPreviousAttributes.gift_card_id

### OrderGiftCardSelectionPreviousAttributes.gift_card_id variant 1

anyOf variant 1: ID of the gift card selected for the order..

- Value shape: string. ID of the gift card selected for the order. ID of the gift card selected for the order. Example: `"gc_01KEZF7C00RT1618WYBM1Y94CG"`. 

### OrderGiftCardSelectionPreviousAttributes.gift_card_id variant 2

anyOf variant 2.

- Value shape: null. ID of the gift card selected for the order. 

### OrderGiftCardSelectionPreviousAttributes.is_frozen

### OrderGiftCardSelectionPreviousAttributes.is_frozen variant 1

anyOf variant 1: Frozen flag on retained selections recorded before lifecycle status was available. False leaves the card's lifecycle status unknown. Earlier selections omit both this flag and status..

- Value shape: boolean. Frozen flag on retained selections recorded before lifecycle status was available. False leaves the card's lifecycle status unknown. Earlier selections omit both this flag and status. 

### OrderGiftCardSelectionPreviousAttributes.is_frozen variant 2

anyOf variant 2.

- Value shape: null. Frozen flag on retained selections recorded before lifecycle status was available. False leaves the card's lifecycle status unknown. Earlier selections omit both this flag and status. 

### OrderGiftCardSelectionPreviousAttributes.last4

### OrderGiftCardSelectionPreviousAttributes.last4 variant 1

anyOf variant 1: Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again..

- Value shape: string. Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again. 

### OrderGiftCardSelectionPreviousAttributes.last4 variant 2

anyOf variant 2.

- Value shape: null. Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again. 

### OrderGiftCardSelectionPreviousAttributes.requires_authorization

### OrderGiftCardSelectionPreviousAttributes.requires_authorization variant 1

anyOf variant 1: Whether the card's current code must be applied again before the order can use it..

- Value shape: boolean. Whether the card's current code must be applied again before the order can use it. 

### OrderGiftCardSelectionPreviousAttributes.requires_authorization variant 2

anyOf variant 2.

- Value shape: null. Whether the card's current code must be applied again before the order can use it. 

### OrderGiftCardSelectionPreviousAttributes.status

### OrderGiftCardSelectionPreviousAttributes.status variant 1

anyOf variant 1: Where the card is in its lifecycle. Only an `active` card offers value: a `frozen` card, frozen by the merchant or by a dispute on a payment that funded it, and a `closed` card have an available_money of zero, though a frozen card's value stays on it. A reservation made before a freeze can still capture. Can be `frozen` when the selected card also needs its current code. Retained selections recorded before lifecycle status was available can omit this field. `null` when the card no longer belongs to the customer who applied it. Apply the card's current code again..

- Value shape: string. Where the card is in its lifecycle. Only an `active` card offers value: a `frozen` card, frozen by the merchant or by a dispute on a payment that funded it, and a `closed` card have an available_money of zero, though a frozen card's value stays on it. A reservation made before a freeze can still capture. Can be `frozen` when the selected card also needs its current code. Retained selections recorded before lifecycle status was available can omit this field. `null` when the card no longer belongs to the customer who applied it. Apply the card's current code again. Where the card is in its lifecycle. Only an `active` card offers value: a `frozen` card, frozen by the merchant or by a dispute on a payment that funded it, and a `closed` card have an available_money of zero, though a frozen card's value stays on it. A reservation made before a freeze can still capture. Can be `frozen` when the selected card also needs its current code. Retained selections recorded before lifecycle status was available can omit this field. `null` when the card no longer belongs to the customer who applied it. Apply the card's current code again. Example: `"active"`. Values: `"pending"`, `"active"`, `"frozen"`, `"closed"`, `null`.

### OrderGiftCardSelectionPreviousAttributes.status variant 2

anyOf variant 2.

- Value shape: null. Where the card is in its lifecycle. Only an `active` card offers value: a `frozen` card, frozen by the merchant or by a dispute on a payment that funded it, and a `closed` card have an available_money of zero, though a frozen card's value stays on it. A reservation made before a freeze can still capture. Can be `frozen` when the selected card also needs its current code. Retained selections recorded before lifecycle status was available can omit this field. `null` when the card no longer belongs to the customer who applied it. Apply the card's current code again. 

