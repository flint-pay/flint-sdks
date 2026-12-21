[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderGiftCardSelectionPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | The card's available balance. |
| `gift_card_id` | Optional | string or null | ID of the gift card selected for the order. `gift_card_id`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributesInput.md#ordergiftcardselectionpreviousattributesinputgift_card_id). |
| `is_frozen` | Optional | boolean or null | Whether the card is frozen, by the merchant or by a dispute on a payment that funded it. A frozen card offers no value for a new payment, so available_money is zero. A reservation made before the freeze can still capture. Can be true when the selected card also needs its current code. `is_frozen`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributesInput.md#ordergiftcardselectionpreviousattributesinputis_frozen). |
| `last4` | Optional | string or null | Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again. `last4`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributesInput.md#ordergiftcardselectionpreviousattributesinputlast4). |
| `requires_authorization` | Optional | boolean or null | Whether the card's current code must be applied again before the order can use it. `requires_authorization`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributesInput.md#ordergiftcardselectionpreviousattributesinputrequires_authorization). |
| `status` | Optional | string or null | Lifecycle status. Null when the customer who applied the card no longer owns it. Values: `"pending"`, `"active"`, `"frozen"`, `"closed"`, `null`. `status`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributesInput.md#ordergiftcardselectionpreviousattributesinputstatus). |

### OrderGiftCardSelectionPreviousAttributesInput.gift_card_id

### OrderGiftCardSelectionPreviousAttributesInput.gift_card_id variant 1

anyOf variant 1: ID of the gift card selected for the order..

- Value shape: string. ID of the gift card selected for the order. ID of the gift card selected for the order. Example: `"gc_01KEZF7C00RT1618WYBM1Y94CG"`. 

### OrderGiftCardSelectionPreviousAttributesInput.gift_card_id variant 2

anyOf variant 2.

- Value shape: null. ID of the gift card selected for the order. 

### OrderGiftCardSelectionPreviousAttributesInput.is_frozen

### OrderGiftCardSelectionPreviousAttributesInput.is_frozen variant 1

anyOf variant 1: Whether the card is frozen, by the merchant or by a dispute on a payment that funded it. A frozen card offers no value for a new payment, so available_money is zero. A reservation made before the freeze can still capture. Can be true when the selected card also needs its current code..

- Value shape: boolean. Whether the card is frozen, by the merchant or by a dispute on a payment that funded it. A frozen card offers no value for a new payment, so available_money is zero. A reservation made before the freeze can still capture. Can be true when the selected card also needs its current code. Whether the card is frozen, by the merchant or by a dispute on a payment that funded it. A frozen card offers no value for a new payment, so available_money is zero. A reservation made before the freeze can still capture. Can be true when the selected card also needs its current code. Example: `false`. 

### OrderGiftCardSelectionPreviousAttributesInput.is_frozen variant 2

anyOf variant 2.

- Value shape: null. Whether the card is frozen, by the merchant or by a dispute on a payment that funded it. A frozen card offers no value for a new payment, so available_money is zero. A reservation made before the freeze can still capture. Can be true when the selected card also needs its current code. 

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

anyOf variant 1: Lifecycle status. Null when the customer who applied the card no longer owns it..

- Value shape: string. Lifecycle status. Null when the customer who applied the card no longer owns it. Values: `"pending"`, `"active"`, `"frozen"`, `"closed"`, `null`.

### OrderGiftCardSelectionPreviousAttributesInput.status variant 2

anyOf variant 2.

- Value shape: null. Lifecycle status. Null when the customer who applied the card no longer owns it. 

