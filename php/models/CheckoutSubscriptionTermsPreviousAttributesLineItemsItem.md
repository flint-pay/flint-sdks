[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutSubscriptionTermsPreviousAttributesLineItemsItem



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `allow_quantity_adjustment` | Optional | boolean or null | Whether the buyer may adjust this line quantity. `allow_quantity_adjustment`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1line_items-variant-1-fields-1allow_quantity_adjustment). |
| `max_quantity` | Optional | integer or null | Maximum buyer quantity, defaulting to 9999. Whole-number quantity; fractional quantities are not supported. `max_quantity`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1line_items-variant-1-fields-1max_quantity). |
| `min_quantity` | Optional | integer or null | Minimum buyer quantity, defaulting to 1. Whole-number quantity; fractional quantities are not supported. `min_quantity`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1line_items-variant-1-fields-1min_quantity). |
| `name` | Optional | string or null | The captured line name. `name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1line_items-variant-1-fields-1name). |
| `quantity` | Optional | integer or null | The line quantity is the seat count. Nothing multiplies it. Whole-number quantity; fractional quantities are not supported. `quantity`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1line_items-variant-1-fields-1quantity). |
| `subscription_plan_line_item_id` | Optional | string or null | The plan line whose terms were captured. Absent when an older snapshot did not record its plan line ID. `subscription_plan_line_item_id`: [declared alternatives](../models/CheckoutSubscriptionTermsPreviousAttributesLineItemsItem.md#checkoutsubscriptiontermspreviousattributeslineitemsitemsubscription_plan_line_item_id). |
| `unit_price_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The captured unit price. |

### CheckoutSubscriptionTermsPreviousAttributesLineItemsItem.allow_quantity_adjustment

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.allow_quantity_adjustment](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1line_items-variant-1-fields-1allow_quantity_adjustment).

### CheckoutSubscriptionTermsPreviousAttributesLineItemsItem.max_quantity

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.max_quantity](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1line_items-variant-1-fields-1max_quantity).

### CheckoutSubscriptionTermsPreviousAttributesLineItemsItem.min_quantity

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.min_quantity](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1line_items-variant-1-fields-1min_quantity).

### CheckoutSubscriptionTermsPreviousAttributesLineItemsItem.name

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.name](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1line_items-variant-1-fields-1name).

### CheckoutSubscriptionTermsPreviousAttributesLineItemsItem.quantity

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.quantity](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1line_items-variant-1-fields-1quantity).

### CheckoutSubscriptionTermsPreviousAttributesLineItemsItem.subscription_plan_line_item_id

### CheckoutSubscriptionTermsPreviousAttributesLineItemsItem.subscription_plan_line_item_id variant 1

anyOf variant 1: The plan line whose terms were captured. Absent when an older snapshot did not record its plan line ID..

- Value shape: string. The plan line whose terms were captured. Absent when an older snapshot did not record its plan line ID. The plan line whose terms were captured. Absent when an older snapshot did not record its plan line ID. pattern: `^spli_[0-9A-HJKMNP-TV-Z]{26}$`. 

### CheckoutSubscriptionTermsPreviousAttributesLineItemsItem.subscription_plan_line_item_id variant 2

anyOf variant 2.

- Value shape: null. The plan line whose terms were captured. Absent when an older snapshot did not record its plan line ID. 

