[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PurchasedGiftCardPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `gift_card_id` | Optional | string or null | ID of the gift card issued for the purchased unit. `gift_card_id`: [declared alternatives](../models/PurchasedGiftCardPreviousAttributes.md#purchasedgiftcardpreviousattributesgift_card_id). |
| `last4` | Optional | string or null | Last four characters of the card's current code. `last4`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1gift_card_redemptions-variant-1-fields-1last4). |
| `original_gift_card_id` | Optional | string or null | ID of the card that this card replaces. Set when restoring reversed value needed a replacement card. `original_gift_card_id`: [declared alternatives](../models/PurchasedGiftCardPreviousAttributes.md#purchasedgiftcardpreviousattributesoriginal_gift_card_id). |
| `restoration_reason` | Optional | string or null | What restored the reversed value onto a replacement card. Values: `"manual_recollection"`, `"processor_recollection"`. `restoration_reason`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1purchased_gift_cards-variant-1-fields-1restoration_reason). |
| `unit_ordinal` | Optional | integer or null | Which unit of the line item's quantity this card was issued for, starting at 1. `unit_ordinal`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1purchased_gift_cards-variant-1-fields-1unit_ordinal). |

### PurchasedGiftCardPreviousAttributes.gift_card_id

### PurchasedGiftCardPreviousAttributes.gift_card_id variant 1

anyOf variant 1: ID of the gift card issued for the purchased unit..

- Value shape: string. ID of the gift card issued for the purchased unit. 

### PurchasedGiftCardPreviousAttributes.gift_card_id variant 2

anyOf variant 2.

- Value shape: null. ID of the gift card issued for the purchased unit. 

### PurchasedGiftCardPreviousAttributes.last4

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.gift_card_redemptions variant 1.[] fields 1.last4](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1gift_card_redemptions-variant-1-fields-1last4).

### PurchasedGiftCardPreviousAttributes.original_gift_card_id

### PurchasedGiftCardPreviousAttributes.original_gift_card_id variant 1

anyOf variant 1: ID of the card that this card replaces. Set when restoring reversed value needed a replacement card..

- Value shape: string. ID of the card that this card replaces. Set when restoring reversed value needed a replacement card. 

### PurchasedGiftCardPreviousAttributes.original_gift_card_id variant 2

anyOf variant 2.

- Value shape: null. ID of the card that this card replaces. Set when restoring reversed value needed a replacement card. 

### PurchasedGiftCardPreviousAttributes.restoration_reason

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards variant 1.[] fields 1.restoration_reason](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1purchased_gift_cards-variant-1-fields-1restoration_reason).

### PurchasedGiftCardPreviousAttributes.unit_ordinal

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards variant 1.[] fields 1.unit_ordinal](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1purchased_gift_cards-variant-1-fields-1unit_ordinal).

