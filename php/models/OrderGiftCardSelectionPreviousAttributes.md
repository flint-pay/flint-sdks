[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderGiftCardSelectionPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The card's available balance. |
| `gift_card_id` | Optional | string or null | ID of the gift card selected for the order. `gift_card_id`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributes.md#ordergiftcardselectionpreviousattributesgift_card_id). |
| `is_frozen` | Optional | boolean or null | Frozen flag on retained selections recorded before lifecycle status was available. False leaves the card's lifecycle status unknown. Earlier selections omit both this flag and status. `is_frozen`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesgift_cards-variant-1-fields-1is_frozen). |
| `last4` | Optional | string or null | Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again. `last4`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesgift_cards-variant-1-fields-1last4). |
| `requires_authorization` | Optional | boolean or null | Whether the card's current code must be applied again before the order can use it. `requires_authorization`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesgift_cards-variant-1-fields-1requires_authorization). |
| `status` | Optional | string or null | Where the card is in its lifecycle. Only an `active` card offers value: a `frozen` card, frozen by the merchant or by a dispute on a payment that funded it, and a `closed` card have an available_money of zero, though a frozen card's value stays on it. A reservation made before a freeze can still capture. Can be `frozen` when the selected card also needs its current code. Retained selections recorded before lifecycle status was available can omit this field. `null` when the card no longer belongs to the customer who applied it. Apply the card's current code again. Values: `"pending"`, `"active"`, `"frozen"`, `"closed"`, `null`. `status`: [declared alternatives](../models/OrderGiftCardSelectionPreviousAttributes.md#ordergiftcardselectionpreviousattributesstatus). |

### OrderGiftCardSelectionPreviousAttributes.gift_card_id

### OrderGiftCardSelectionPreviousAttributes.gift_card_id variant 1

anyOf variant 1: ID of the gift card selected for the order..

- Value shape: string. ID of the gift card selected for the order. 

### OrderGiftCardSelectionPreviousAttributes.gift_card_id variant 2

anyOf variant 2.

- Value shape: null. ID of the gift card selected for the order. 

### OrderGiftCardSelectionPreviousAttributes.is_frozen

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_cards variant 1.[] fields 1.is_frozen](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesgift_cards-variant-1-fields-1is_frozen).

### OrderGiftCardSelectionPreviousAttributes.last4

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_cards variant 1.[] fields 1.last4](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesgift_cards-variant-1-fields-1last4).

### OrderGiftCardSelectionPreviousAttributes.requires_authorization

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_cards variant 1.[] fields 1.requires_authorization](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesgift_cards-variant-1-fields-1requires_authorization).

### OrderGiftCardSelectionPreviousAttributes.status

### OrderGiftCardSelectionPreviousAttributes.status variant 1

anyOf variant 1: Where the card is in its lifecycle. Only an `active` card offers value: a `frozen` card, frozen by the merchant or by a dispute on a payment that funded it, and a `closed` card have an available_money of zero, though a frozen card's value stays on it. A reservation made before a freeze can still capture. Can be `frozen` when the selected card also needs its current code. Retained selections recorded before lifecycle status was available can omit this field. `null` when the card no longer belongs to the customer who applied it. Apply the card's current code again..

- Value shape: string. Where the card is in its lifecycle. Only an `active` card offers value: a `frozen` card, frozen by the merchant or by a dispute on a payment that funded it, and a `closed` card have an available_money of zero, though a frozen card's value stays on it. A reservation made before a freeze can still capture. Can be `frozen` when the selected card also needs its current code. Retained selections recorded before lifecycle status was available can omit this field. `null` when the card no longer belongs to the customer who applied it. Apply the card's current code again. Values: `"pending"`, `"active"`, `"frozen"`, `"closed"`, `null`.

### OrderGiftCardSelectionPreviousAttributes.status variant 2

anyOf variant 2.

- Value shape: null. Where the card is in its lifecycle. Only an `active` card offers value: a `frozen` card, frozen by the merchant or by a dispute on a payment that funded it, and a `closed` card have an available_money of zero, though a frozen card's value stays on it. A reservation made before a freeze can still capture. Can be `frozen` when the selected card also needs its current code. Retained selections recorded before lifecycle status was available can omit this field. `null` when the card no longer belongs to the customer who applied it. Apply the card's current code again. 

