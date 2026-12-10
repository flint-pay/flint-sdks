[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## WebhookSnapshotOrderDiscountPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Discount amount before limits apply, such as 20% of $100 resolving to $20. `amount_money`: [declared alternatives](../models/InvoiceDiscountPreviousAttributes.md#invoicediscountpreviousattributesamount_money). |
| `applied_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Amount the discount took off. It is less than `amount_money` when a limit applies, such as a discount that would take the order below zero. `applied_money`: [declared alternatives](../models/InvoiceDiscountPreviousAttributes.md#invoicediscountpreviousattributesapplied_money). |
| `customer_facing_name` | Optional | string or null | Name the buyer sees for the discount. `customer_facing_name`: [declared alternatives](../models/InvoiceDiscountPreviousAttributes.md#invoicediscountpreviousattributescustomer_facing_name). |
| `discount_class` | Optional | string or null | Which part of the order the discount reduces. Values: `"order"`, `"line_item"`, `"service_charge"`. `discount_class`: [declared alternatives](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributesdiscount_class). |
| `loyalty_account_id` | Optional | string or null | The loyalty account charged for the reward. Null when another discount source was used. `loyalty_account_id`: [declared alternatives](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributesloyalty_account_id). |
| `loyalty_points` | Optional | integer or null | The reward's points cost when it was applied. Null when another discount source was used. `loyalty_points`: [declared alternatives](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributesloyalty_points). |
| `loyalty_reward_id` | Optional | string or null | The applied reward. Null when another discount source was used. `loyalty_reward_id`: [declared alternatives](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributesloyalty_reward_id). |
| `order_charge_ids` | Optional | Array of string or null | IDs of the charges this discount reduces. `order_charge_ids`: [declared alternatives](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributesorder_charge_ids). |
| `order_discount_id` | Optional | string or null | Order discount ID. It starts with ad_. Pass it to POST /v1/orders/{order_id}/discounts/remove to remove the discount. `order_discount_id`: [declared alternatives](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributesorder_discount_id). |
| `order_id` | Optional | string or null | ID of the order the discount applies to. `order_id`: [declared alternatives](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributesorder_id). |
| `order_line_item_ids` | Optional | Array of string or null | IDs of the order line items this discount applies to. `order_line_item_ids`: [declared alternatives](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributesorder_line_item_ids). |
| `promotion_code` | Optional | string or null | Promotion code used to create this discount. Present only when source is promotion and a code was used. `promotion_code`: [declared alternatives](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributespromotion_code). |
| `promotion_id` | Optional | string or null | Promotion that created this discount. Present only when source is promotion. `promotion_id`: [declared alternatives](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributespromotion_id). |
| `source` | Optional | string or null | Where the discount came from. Values: `"manual"`, `"promotion"`, `"plan_change_credit"`, `"proration"`, `"prepaid_delivery"`, `"loyalty_reward"`. `source`: [declared alternatives](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributessource). |
| `status` | Optional | string or null | Redemption state of the discount. Values: `"pending"`, `"redeemed"`, `"canceled"`. `status`: [declared alternatives](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributesstatus). |

### WebhookSnapshotOrderDiscountPreviousAttributes.amount_money

Declared alternatives: [InvoiceDiscountPreviousAttributes.amount_money](../models/InvoiceDiscountPreviousAttributes.md#invoicediscountpreviousattributesamount_money).

### WebhookSnapshotOrderDiscountPreviousAttributes.applied_money

Declared alternatives: [InvoiceDiscountPreviousAttributes.applied_money](../models/InvoiceDiscountPreviousAttributes.md#invoicediscountpreviousattributesapplied_money).

### WebhookSnapshotOrderDiscountPreviousAttributes.customer_facing_name

Declared alternatives: [InvoiceDiscountPreviousAttributes.customer_facing_name](../models/InvoiceDiscountPreviousAttributes.md#invoicediscountpreviousattributescustomer_facing_name).

### WebhookSnapshotOrderDiscountPreviousAttributes.discount_class

### WebhookSnapshotOrderDiscountPreviousAttributes.discount_class variant 1

anyOf variant 1: Which part of the order the discount reduces..

- Value shape: string. Which part of the order the discount reduces. Values: `"order"`, `"line_item"`, `"service_charge"`.

### WebhookSnapshotOrderDiscountPreviousAttributes.discount_class variant 2

anyOf variant 2.

- Value shape: null. Which part of the order the discount reduces. 

### WebhookSnapshotOrderDiscountPreviousAttributes.loyalty_account_id

### WebhookSnapshotOrderDiscountPreviousAttributes.loyalty_account_id variant 1

anyOf variant 1: The loyalty account charged for the reward. Null when another discount source was used..

- Value shape: string. The loyalty account charged for the reward. Null when another discount source was used. The loyalty account charged for the reward. Null when another discount source was used. Example: `"lya_01KEZF7C00RBTT7GJAWBT2GDH2"`. 

### WebhookSnapshotOrderDiscountPreviousAttributes.loyalty_account_id variant 2

anyOf variant 2.

- Value shape: null. The loyalty account charged for the reward. Null when another discount source was used. 

### WebhookSnapshotOrderDiscountPreviousAttributes.loyalty_points

### WebhookSnapshotOrderDiscountPreviousAttributes.loyalty_points variant 1

anyOf variant 1: The reward's points cost when it was applied. Null when another discount source was used..

- Value shape: integer. The reward's points cost when it was applied. Null when another discount source was used. The reward's points cost when it was applied. Null when another discount source was used. Format: `int64`. 

### WebhookSnapshotOrderDiscountPreviousAttributes.loyalty_points variant 2

anyOf variant 2.

- Value shape: null. The reward's points cost when it was applied. Null when another discount source was used. 

### WebhookSnapshotOrderDiscountPreviousAttributes.loyalty_reward_id

### WebhookSnapshotOrderDiscountPreviousAttributes.loyalty_reward_id variant 1

anyOf variant 1: The applied reward. Null when another discount source was used..

- Value shape: string. The applied reward. Null when another discount source was used. The applied reward. Null when another discount source was used. Example: `"lyr_01KEZF7C00GZKT1QDMQAHRE08N"`. 

### WebhookSnapshotOrderDiscountPreviousAttributes.loyalty_reward_id variant 2

anyOf variant 2.

- Value shape: null. The applied reward. Null when another discount source was used. 

### WebhookSnapshotOrderDiscountPreviousAttributes.order_charge_ids

### WebhookSnapshotOrderDiscountPreviousAttributes.order_charge_ids variant 1

anyOf variant 1: IDs of the charges this discount reduces..

- Value shape: Array of string. IDs of the charges this discount reduces. Items: Example: `"och_01KEZF7C00XX8AKACP0GHKFWWT"`. 

### WebhookSnapshotOrderDiscountPreviousAttributes.order_charge_ids variant 2

anyOf variant 2.

- Value shape: null. IDs of the charges this discount reduces. 

### WebhookSnapshotOrderDiscountPreviousAttributes.order_discount_id

### WebhookSnapshotOrderDiscountPreviousAttributes.order_discount_id variant 1

anyOf variant 1: Order discount ID. It starts with ad_. Pass it to POST /v1/orders/{order_id}/discounts/remove to remove the discount..

- Value shape: string. Order discount ID. It starts with ad_. Pass it to POST /v1/orders/{order_id}/discounts/remove to remove the discount. Order discount ID. It starts with ad_. Pass it to POST /v1/orders/{order_id}/discounts/remove to remove the discount. Example: `"ad_01KEZF7C00T30DH97GR0A9BF31"`. 

### WebhookSnapshotOrderDiscountPreviousAttributes.order_discount_id variant 2

anyOf variant 2.

- Value shape: null. Order discount ID. It starts with ad_. Pass it to POST /v1/orders/{order_id}/discounts/remove to remove the discount. 

### WebhookSnapshotOrderDiscountPreviousAttributes.order_id

### WebhookSnapshotOrderDiscountPreviousAttributes.order_id variant 1

anyOf variant 1: ID of the order the discount applies to..

- Value shape: string. ID of the order the discount applies to. ID of the order the discount applies to. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. 

### WebhookSnapshotOrderDiscountPreviousAttributes.order_id variant 2

anyOf variant 2.

- Value shape: null. ID of the order the discount applies to. 

### WebhookSnapshotOrderDiscountPreviousAttributes.order_line_item_ids

### WebhookSnapshotOrderDiscountPreviousAttributes.order_line_item_ids variant 1

anyOf variant 1: IDs of the order line items this discount applies to..

- Value shape: Array of string. IDs of the order line items this discount applies to. Items: Example: `"li_01KEZF7C008YPRCK7VDKTGWR31"`. 

### WebhookSnapshotOrderDiscountPreviousAttributes.order_line_item_ids variant 2

anyOf variant 2.

- Value shape: null. IDs of the order line items this discount applies to. 

### WebhookSnapshotOrderDiscountPreviousAttributes.promotion_code

### WebhookSnapshotOrderDiscountPreviousAttributes.promotion_code variant 1

anyOf variant 1: Promotion code used to create this discount. Present only when source is promotion and a code was used..

- Value shape: string. Promotion code used to create this discount. Present only when source is promotion and a code was used. 

### WebhookSnapshotOrderDiscountPreviousAttributes.promotion_code variant 2

anyOf variant 2.

- Value shape: null. Promotion code used to create this discount. Present only when source is promotion and a code was used. 

### WebhookSnapshotOrderDiscountPreviousAttributes.promotion_id

### WebhookSnapshotOrderDiscountPreviousAttributes.promotion_id variant 1

anyOf variant 1: Promotion that created this discount. Present only when source is promotion..

- Value shape: string. Promotion that created this discount. Present only when source is promotion. Promotion that created this discount. Present only when source is promotion. Example: `"promo_01KEZF7C00QQ8EZ74BDYSZ315V"`. 

### WebhookSnapshotOrderDiscountPreviousAttributes.promotion_id variant 2

anyOf variant 2.

- Value shape: null. Promotion that created this discount. Present only when source is promotion. 

### WebhookSnapshotOrderDiscountPreviousAttributes.source

### WebhookSnapshotOrderDiscountPreviousAttributes.source variant 1

anyOf variant 1: Where the discount came from..

- Value shape: string. Where the discount came from. Values: `"manual"`, `"promotion"`, `"plan_change_credit"`, `"proration"`, `"prepaid_delivery"`, `"loyalty_reward"`.

### WebhookSnapshotOrderDiscountPreviousAttributes.source variant 2

anyOf variant 2.

- Value shape: null. Where the discount came from. 

### WebhookSnapshotOrderDiscountPreviousAttributes.status

### WebhookSnapshotOrderDiscountPreviousAttributes.status variant 1

anyOf variant 1: Redemption state of the discount..

- Value shape: string. Redemption state of the discount. Values: `"pending"`, `"redeemed"`, `"canceled"`.

### WebhookSnapshotOrderDiscountPreviousAttributes.status variant 2

anyOf variant 2.

- Value shape: null. Redemption state of the discount. 

