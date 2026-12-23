[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderGiftCardSelectionPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | The card's available balance. |
| `gift_card_id` | Optional | string or null | ID of the gift card selected for the order. `gift_card_id`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributesInput.md#ordergiftcardselectionpreviousattributesinputgift_card_id). |
| `is_frozen` | Optional | boolean or null | Frozen flag on retained selections recorded before lifecycle status was available. False leaves the card's lifecycle status unknown. Earlier selections omit both this flag and status. `is_frozen`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributesInput.md#ordergiftcardselectionpreviousattributesinputis_frozen). |
| `last4` | Optional | string or null | Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again. `last4`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributesInput.md#ordergiftcardselectionpreviousattributesinputlast4). |
| `requires_authorization` | Optional | boolean or null | Whether the card's current code must be applied again before the order can use it. `requires_authorization`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributesInput.md#ordergiftcardselectionpreviousattributesinputrequires_authorization). |
| `status` | Optional | string or null | Where the card is in its lifecycle. Only an `active` card offers value: a `frozen` card, frozen by the merchant or by a dispute on a payment that funded it, and a `closed` card have an available_money of zero, though a frozen card's value stays on it. A reservation made before a freeze can still capture. Can be `frozen` when the selected card also needs its current code. Retained selections recorded before lifecycle status was available can omit this field. `null` when the card no longer belongs to the customer who applied it. Apply the card's current code again. Values: `"pending"`, `"active"`, `"frozen"`, `"closed"`, `null`. `status`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributesInput.md#ordergiftcardselectionpreviousattributesinputstatus). |

### OrderGiftCardSelectionPreviousAttributesInput.gift_card_id

### OrderGiftCardSelectionPreviousAttributesInput.gift_card_id variant 1

anyOf variant 1: ID of the gift card selected for the order..

- Value shape: string. ID of the gift card selected for the order. ID of the gift card selected for the order. Example: `"gc_01KEZF7C00RT1618WYBM1Y94CG"`. 

### OrderGiftCardSelectionPreviousAttributesInput.gift_card_id variant 2

anyOf variant 2.

- Value shape: null. ID of the gift card selected for the order. 

### OrderGiftCardSelectionPreviousAttributesInput.is_frozen

### OrderGiftCardSelectionPreviousAttributesInput.is_frozen variant 1

anyOf variant 1: Frozen flag on retained selections recorded before lifecycle status was available. False leaves the card's lifecycle status unknown. Earlier selections omit both this flag and status..

- Value shape: boolean. Frozen flag on retained selections recorded before lifecycle status was available. False leaves the card's lifecycle status unknown. Earlier selections omit both this flag and status. 

### OrderGiftCardSelectionPreviousAttributesInput.is_frozen variant 2

anyOf variant 2.

- Value shape: null. Frozen flag on retained selections recorded before lifecycle status was available. False leaves the card's lifecycle status unknown. Earlier selections omit both this flag and status. 

### OrderGiftCardSelectionPreviousAttributesInput.last4

### OrderGiftCardSelectionPreviousAttributesInput.last4 variant 1

anyOf variant 1: Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again..

- Value shape: string. Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again. 

### OrderGiftCardSelectionPreviousAttributesInput.last4 variant 2

anyOf variant 2.

- Value shape: null. Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again. 

### OrderGiftCardSelectionPreviousAttributesInput.requires_authorization

### OrderGiftCardSelectionPreviousAttributesInput.requires_authorization variant 1

anyOf variant 1: Whether the card's current code must be applied again before the order can use it..

- Value shape: boolean. Whether the card's current code must be applied again before the order can use it. 

### OrderGiftCardSelectionPreviousAttributesInput.requires_authorization variant 2

anyOf variant 2.

- Value shape: null. Whether the card's current code must be applied again before the order can use it. 

### OrderGiftCardSelectionPreviousAttributesInput.status

### OrderGiftCardSelectionPreviousAttributesInput.status variant 1

anyOf variant 1: Where the card is in its lifecycle. Only an `active` card offers value: a `frozen` card, frozen by the merchant or by a dispute on a payment that funded it, and a `closed` card have an available_money of zero, though a frozen card's value stays on it. A reservation made before a freeze can still capture. Can be `frozen` when the selected card also needs its current code. Retained selections recorded before lifecycle status was available can omit this field. `null` when the card no longer belongs to the customer who applied it. Apply the card's current code again..

- Value shape: string. Where the card is in its lifecycle. Only an `active` card offers value: a `frozen` card, frozen by the merchant or by a dispute on a payment that funded it, and a `closed` card have an available_money of zero, though a frozen card's value stays on it. A reservation made before a freeze can still capture. Can be `frozen` when the selected card also needs its current code. Retained selections recorded before lifecycle status was available can omit this field. `null` when the card no longer belongs to the customer who applied it. Apply the card's current code again. Where the card is in its lifecycle. Only an `active` card offers value: a `frozen` card, frozen by the merchant or by a dispute on a payment that funded it, and a `closed` card have an available_money of zero, though a frozen card's value stays on it. A reservation made before a freeze can still capture. Can be `frozen` when the selected card also needs its current code. Retained selections recorded before lifecycle status was available can omit this field. `null` when the card no longer belongs to the customer who applied it. Apply the card's current code again. Example: `"active"`. Values: `"pending"`, `"active"`, `"frozen"`, `"closed"`, `null`.

### OrderGiftCardSelectionPreviousAttributesInput.status variant 2

anyOf variant 2.

- Value shape: null. Where the card is in its lifecycle. Only an `active` card offers value: a `frozen` card, frozen by the merchant or by a dispute on a payment that funded it, and a `closed` card have an available_money of zero, though a frozen card's value stays on it. A reservation made before a freeze can still capture. Can be `frozen` when the selected card also needs its current code. Retained selections recorded before lifecycle status was available can omit this field. `null` when the card no longer belongs to the customer who applied it. Apply the card's current code again. 

