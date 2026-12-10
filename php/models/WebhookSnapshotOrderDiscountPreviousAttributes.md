[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## WebhookSnapshotOrderDiscountPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Discount amount before limits apply, such as 20% of $100 resolving to $20. |
| `applied_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Amount the discount took off. It is less than `amount_money` when a limit applies, such as a discount that would take the order below zero. |
| `customer_facing_name` | Optional | string or null | Name the buyer sees for the discount. `customer_facing_name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1customer_facing_name). |
| `discount_class` | Optional | string or null | Which part of the order the discount reduces. Values: `"order"`, `"line_item"`, `"service_charge"`. `discount_class`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1discount_class). |
| `loyalty_account_id` | Optional | string or null | The loyalty account charged for the reward. Null when another discount source was used. `loyalty_account_id`: [declared alternatives](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributesloyalty_account_id). |
| `loyalty_points` | Optional | integer or null | The reward's points cost when it was applied. Null when another discount source was used. `loyalty_points`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1loyalty_points). |
| `loyalty_reward_id` | Optional | string or null | The applied reward. Null when another discount source was used. `loyalty_reward_id`: [declared alternatives](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributesloyalty_reward_id). |
| `order_charge_ids` | Optional | Array of string or null | IDs of the charges this discount reduces. `order_charge_ids`: [declared alternatives](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributesorder_charge_ids). |
| `order_discount_id` | Optional | string or null | Order discount ID. It starts with ad_. Pass it to POST /v1/orders/{order_id}/discounts/remove to remove the discount. `order_discount_id`: [declared alternatives](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributesorder_discount_id). |
| `order_id` | Optional | string or null | ID of the order the discount applies to. `order_id`: [declared alternatives](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributesorder_id). |
| `order_line_item_ids` | Optional | Array of string or null | IDs of the order line items this discount applies to. `order_line_item_ids`: [declared alternatives](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributesorder_line_item_ids). |
| `promotion_code` | Optional | string or null | Promotion code used to create this discount. Present only when source is promotion and a code was used. `promotion_code`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1promotion_code). |
| `promotion_id` | Optional | string or null | Promotion that created this discount. Present only when source is promotion. `promotion_id`: [declared alternatives](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributespromotion_id). |
| `source` | Optional | string or null | Where the discount came from. Values: `"manual"`, `"promotion"`, `"plan_change_credit"`, `"proration"`, `"prepaid_delivery"`, `"loyalty_reward"`. `source`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1source). |
| `status` | Optional | string or null | Redemption state of the discount. Values: `"pending"`, `"redeemed"`, `"canceled"`. `status`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1status). |

### WebhookSnapshotOrderDiscountPreviousAttributes.customer_facing_name

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.customer_facing_name](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1customer_facing_name).

### WebhookSnapshotOrderDiscountPreviousAttributes.discount_class

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.discount_class](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1discount_class).

### WebhookSnapshotOrderDiscountPreviousAttributes.loyalty_account_id

### WebhookSnapshotOrderDiscountPreviousAttributes.loyalty_account_id variant 1

anyOf variant 1: The loyalty account charged for the reward. Null when another discount source was used..

- Value shape: string. The loyalty account charged for the reward. Null when another discount source was used. 

### WebhookSnapshotOrderDiscountPreviousAttributes.loyalty_account_id variant 2

anyOf variant 2.

- Value shape: null. The loyalty account charged for the reward. Null when another discount source was used. 

### WebhookSnapshotOrderDiscountPreviousAttributes.loyalty_points

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.loyalty_points](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1loyalty_points).

### WebhookSnapshotOrderDiscountPreviousAttributes.loyalty_reward_id

### WebhookSnapshotOrderDiscountPreviousAttributes.loyalty_reward_id variant 1

anyOf variant 1: The applied reward. Null when another discount source was used..

- Value shape: string. The applied reward. Null when another discount source was used. 

### WebhookSnapshotOrderDiscountPreviousAttributes.loyalty_reward_id variant 2

anyOf variant 2.

- Value shape: null. The applied reward. Null when another discount source was used. 

### WebhookSnapshotOrderDiscountPreviousAttributes.order_charge_ids

### WebhookSnapshotOrderDiscountPreviousAttributes.order_charge_ids variant 1

anyOf variant 1: IDs of the charges this discount reduces..

- Value shape: Array of string. IDs of the charges this discount reduces. 

### WebhookSnapshotOrderDiscountPreviousAttributes.order_charge_ids variant 2

anyOf variant 2.

- Value shape: null. IDs of the charges this discount reduces. 

### WebhookSnapshotOrderDiscountPreviousAttributes.order_discount_id

### WebhookSnapshotOrderDiscountPreviousAttributes.order_discount_id variant 1

anyOf variant 1: Order discount ID. It starts with ad_. Pass it to POST /v1/orders/{order_id}/discounts/remove to remove the discount..

- Value shape: string. Order discount ID. It starts with ad_. Pass it to POST /v1/orders/{order_id}/discounts/remove to remove the discount. 

### WebhookSnapshotOrderDiscountPreviousAttributes.order_discount_id variant 2

anyOf variant 2.

- Value shape: null. Order discount ID. It starts with ad_. Pass it to POST /v1/orders/{order_id}/discounts/remove to remove the discount. 

### WebhookSnapshotOrderDiscountPreviousAttributes.order_id

### WebhookSnapshotOrderDiscountPreviousAttributes.order_id variant 1

anyOf variant 1: ID of the order the discount applies to..

- Value shape: string. ID of the order the discount applies to. 

### WebhookSnapshotOrderDiscountPreviousAttributes.order_id variant 2

anyOf variant 2.

- Value shape: null. ID of the order the discount applies to. 

### WebhookSnapshotOrderDiscountPreviousAttributes.order_line_item_ids

### WebhookSnapshotOrderDiscountPreviousAttributes.order_line_item_ids variant 1

anyOf variant 1: IDs of the order line items this discount applies to..

- Value shape: Array of string. IDs of the order line items this discount applies to. 

### WebhookSnapshotOrderDiscountPreviousAttributes.order_line_item_ids variant 2

anyOf variant 2.

- Value shape: null. IDs of the order line items this discount applies to. 

### WebhookSnapshotOrderDiscountPreviousAttributes.promotion_code

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.promotion_code](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1promotion_code).

### WebhookSnapshotOrderDiscountPreviousAttributes.promotion_id

### WebhookSnapshotOrderDiscountPreviousAttributes.promotion_id variant 1

anyOf variant 1: Promotion that created this discount. Present only when source is promotion..

- Value shape: string. Promotion that created this discount. Present only when source is promotion. 

### WebhookSnapshotOrderDiscountPreviousAttributes.promotion_id variant 2

anyOf variant 2.

- Value shape: null. Promotion that created this discount. Present only when source is promotion. 

### WebhookSnapshotOrderDiscountPreviousAttributes.source

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.source](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1source).

### WebhookSnapshotOrderDiscountPreviousAttributes.status

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.status](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1status).

