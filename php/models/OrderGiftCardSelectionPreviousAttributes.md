[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderGiftCardSelectionPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The card's available balance. |
| `gift_card_id` | Optional | string or null | ID of the gift card selected for the order. `gift_card_id`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributes.md#ordergiftcardselectionpreviousattributesgift_card_id). |
| `is_frozen` | Optional | boolean or null | Whether the card is frozen, by the merchant or by a dispute on a payment that funded it. A frozen card offers no value for a new payment, so available_money is zero. A reservation made before the freeze can still capture. Can be true when the selected card also needs its current code. `is_frozen`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributes.md#ordergiftcardselectionpreviousattributesis_frozen). |
| `last4` | Optional | string or null | Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again. `last4`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesavailable_store_credit-variant-1-fields-1last4). |
| `requires_authorization` | Optional | boolean or null | Whether the card's current code must be applied again before the order can use it. `requires_authorization`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesavailable_store_credit-variant-1-fields-1requires_authorization). |
| `status` | Optional | string or null | Lifecycle status. Null when the customer who applied the card no longer owns it. Values: `"pending"`, `"active"`, `"frozen"`, `"closed"`, `null`. `status`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesavailable_store_credit-variant-1-fields-1status). |

### OrderGiftCardSelectionPreviousAttributes.gift_card_id

### OrderGiftCardSelectionPreviousAttributes.gift_card_id variant 1

anyOf variant 1: ID of the gift card selected for the order..

- Value shape: string. ID of the gift card selected for the order. 

### OrderGiftCardSelectionPreviousAttributes.gift_card_id variant 2

anyOf variant 2.

- Value shape: null. ID of the gift card selected for the order. 

### OrderGiftCardSelectionPreviousAttributes.is_frozen

### OrderGiftCardSelectionPreviousAttributes.is_frozen variant 1

anyOf variant 1: Whether the card is frozen, by the merchant or by a dispute on a payment that funded it. A frozen card offers no value for a new payment, so available_money is zero. A reservation made before the freeze can still capture. Can be true when the selected card also needs its current code..

- Value shape: boolean. Whether the card is frozen, by the merchant or by a dispute on a payment that funded it. A frozen card offers no value for a new payment, so available_money is zero. A reservation made before the freeze can still capture. Can be true when the selected card also needs its current code. 

### OrderGiftCardSelectionPreviousAttributes.is_frozen variant 2

anyOf variant 2.

- Value shape: null. Whether the card is frozen, by the merchant or by a dispute on a payment that funded it. A frozen card offers no value for a new payment, so available_money is zero. A reservation made before the freeze can still capture. Can be true when the selected card also needs its current code. 

### OrderGiftCardSelectionPreviousAttributes.last4

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit variant 1.[] fields 1.last4](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesavailable_store_credit-variant-1-fields-1last4).

### OrderGiftCardSelectionPreviousAttributes.requires_authorization

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit variant 1.[] fields 1.requires_authorization](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesavailable_store_credit-variant-1-fields-1requires_authorization).

### OrderGiftCardSelectionPreviousAttributes.status

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit variant 1.[] fields 1.status](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesavailable_store_credit-variant-1-fields-1status).

