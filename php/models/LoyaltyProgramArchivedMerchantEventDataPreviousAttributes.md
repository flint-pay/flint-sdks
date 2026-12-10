[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyProgramArchivedMerchantEventDataPreviousAttributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `automatic_enrollment_enabled` | Optional | boolean or null | Automatically enrolls an eligible customer on their first paid order. `automatic_enrollment_enabled`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesautomatic_enrollment_enabled). |
| `created_at` | Optional | string or null | When the resource was created. `created_at`: [declared alternatives](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributescreated_at). |
| `earning_enabled` | Optional | boolean or null | Controls new order earning decisions. Existing earned points can still be taken back after refunds. `earning_enabled`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_enabled). |
| `earning_rules` | Optional | Array of Alternative shapes (see declared variants) or null | Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. `earning_rules`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules). |
| `loyalty_program_id` | Optional | string or null | The program's Flint ID. `loyalty_program_id`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesloyalty_program_id). |
| `metadata` | Optional | Map of string or null | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. `metadata`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesmetadata). |
| `name` | Optional | string or null | Name of the program shown to buyers. `name`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesname). |
| `points_name` | Optional | [LoyaltyPointsNamePreviousAttributes](../models/LoyaltyPointsNamePreviousAttributes.md#loyaltypointsnamepreviousattributes) or null | The singular and plural names of the program's points. |
| `redemption_enabled` | Optional | boolean or null | Allows new reward applications while the program is active. `redemption_enabled`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesredemption_enabled). |
| `status` | Optional | string or null | Whether the program is active, paused, or archived. Values: `"active"`, `"inactive"`, `"archived"`. `status`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesstatus). |
| `updated_at` | Optional | string or null | When the resource last changed. `updated_at`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesupdated_at). |
| `version` | Optional | integer or null | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. `version`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1version). |

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.automatic_enrollment_enabled

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.automatic_enrollment_enabled variant 1

anyOf variant 1: Automatically enrolls an eligible customer on their first paid order..

- Value shape: boolean. Automatically enrolls an eligible customer on their first paid order. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.automatic_enrollment_enabled variant 2

anyOf variant 2.

- Value shape: null. Automatically enrolls an eligible customer on their first paid order. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.created_at

Declared alternatives: [LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.created_at](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributescreated_at).

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_enabled

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_enabled variant 1

anyOf variant 1: Controls new order earning decisions. Existing earned points can still be taken back after refunds..

- Value shape: boolean. Controls new order earning decisions. Existing earned points can still be taken back after refunds. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_enabled variant 2

anyOf variant 2.

- Value shape: null. Controls new order earning decisions. Existing earned points can still be taken back after refunds. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1

anyOf variant 1: Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect..

- Value shape: Array of Alternative shapes (see declared variants). Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. maxItems: `20`. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 2

anyOf variant 2.

- Value shape: null. Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1

An earning rule whose type determines what earns points.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Conditional | (Alternative shapes (see declared variants) or null) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. `eligibility_rules`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules). |
| `item_rules` | Conditional | Varies by condition | `item_rules`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1item_rules), [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-3item_rules). |
| `loyalty_earning_rule_id` | Optional | string or null | The owned rule ID. Omit on update to add a new rule. `loyalty_earning_rule_id`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1loyalty_earning_rule_id). |
| `name` | Optional | string or null | Name shown to buyers. Null when the rule has no name. `name`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1name). |
| `points` | Optional | integer or null | Number of points earned each time this rule awards points. `points`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1points). |
| `schedule` | Optional | Alternative shapes (see declared variants) | When the rule applies. Null when there is no schedule. `schedule`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1schedule). |
| `spend_money` | Conditional | Alternative shapes (see declared variants) | Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. `spend_money`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1spend_money). |
| `type` | Optional | string or null | Selects how the rule earns points. `type`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1type), [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-2type), [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-3type), [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-4type). |

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1: `type` = `"spend"`

anyOf LoyaltySpendEarningRulePreviousAttributes.

- Optional: `eligibility_rules`, `item_rules`, `spend_money`.
- Constraints for `item_rules`: (Alternative shapes (see declared variants) or null) or null. Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions.
- Constraints for `type`: Values: `"spend"`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 2: `type` = `"order"`

anyOf LoyaltyOrderEarningRulePreviousAttributes.

- Optional: `eligibility_rules`.
- Undeclared: `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"order"`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 3: `type` = `"item"`

anyOf LoyaltyItemEarningRulePreviousAttributes.

- Optional: `eligibility_rules`, `item_rules`.
- Undeclared: `spend_money`.
- Constraints for `item_rules`: Alternative shapes (see declared variants) or null. Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories.
- Constraints for `type`: Values: `"item"`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 4: `type` = `"enrollment"`

anyOf LoyaltyEnrollmentEarningRulePreviousAttributes.

- Undeclared: `eligibility_rules`, `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"enrollment"`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules

Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `all` | Conditional | Array of Alternative shapes (see declared variants) or null | Rules and nested groups that must all match. `all`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all). |
| `any` | Conditional | Array of Alternative shapes (see declared variants) or null | Rules and nested groups of which at least one must match. `any`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all-variant-1-fields-1-variant-3any). |

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1

anyOf variant 1: Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions.; anyOf PromotionRuleGroupPreviousAttributes; anyOf variant 1.

- Optional: `all`.
- Undeclared: `any`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 2

anyOf variant 1: Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions.; anyOf PromotionRuleGroupPreviousAttributes; anyOf variant 2.

- Optional: `any`.
- Undeclared: `all`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 3, 4

anyOf variant 1: Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions.; anyOf variant 2; anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1

anyOf variant 1: Rules and nested groups that must all match..

- Value shape: Array of Alternative shapes (see declared variants). Rules and nested groups that must all match. Rules and nested groups that must all match. minItems: `1`. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 2

anyOf variant 2.

- Value shape: null. Rules and nested groups that must all match. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `attribute` | Conditional | string or null | Field the rule tests. The attribute fixes the value type and the operators that are legal for it: money attributes accept comparison operators but not eq or in, booleans accept eq only, and so on. The full attribute/type/operator matrix is machine-readable in x-flint-rule-attributes on this schema. metadata.&lt;key> reads a string from the customer's metadata and accepts the string operators. A disallowed operator returns `400 INVALID_REQUEST` naming the operator, and the message lists the operators the attribute allows. customer.paid_order_count counts the customer's other orders in the same merchant and environment, with live and test mode counted separately, that have at least one successfully settled payment above zero, including partial payments, or are completed zero-total orders, including orders completed with a 100% promotion or gift card. Later refunds and disputes do not remove an order. The current order, failed, canceled, or expired attempts, unpaid drafts, and unpaid open invoices do not count. Guest purchases linked through link_guest_purchases count; unlinked guest orders are never matched by email. The order's customer takes precedence over a checkout session's merchant-named or email-verified customer; typed email alone does not identify a customer. Without an identified customer the promotion is declined with customer_required. Combine eq 0 with max_uses_per_customer: 1 for a first-order guarantee across concurrent checkouts. `attribute`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all-variant-1-fields-1-variant-1attribute). |
| `currency_options` | Conditional | Map of [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Alternative thresholds for money-valued rules, keyed by currency code. Each Money currency must match its key. `currency_options`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all-variant-1-fields-1-variant-1currency_options). |
| `operator` | Conditional | string or null | Comparison to apply to the attribute. The attribute determines which operators are allowed. Values: `"eq"`, `"ne"`, `"gt"`, `"gte"`, `"lt"`, `"lte"`, `"in"`, `"contains"`, `"is_defined"`. `operator`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all-variant-1-fields-1-variant-1operator). |
| `values` | Conditional | Array of ((string or number or boolean or [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes))) or null | Comparison values with the type required by the attribute. Omit for is_defined, which tests whether the attribute is present. `values`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all-variant-1-fields-1-variant-1values). |
| `all` | Conditional | Array of Alternative shapes (see declared variants) or null | Rules and nested groups that must all match. `all`: [field definitions](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all). |
| `any` | Conditional | Array of Alternative shapes (see declared variants) or null | Rules and nested groups of which at least one must match. `any`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all-variant-1-fields-1-variant-3any). |

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1

anyOf PromotionRulePreviousAttributes.

- Optional: `attribute`, `currency_options`, `operator`, `values`.
- Undeclared: `all`, `any`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 2

anyOf PromotionRuleGroupPreviousAttributes; anyOf variant 1.

- Optional: `all`.
- Undeclared: `attribute`, `currency_options`, `operator`, `values`, `any`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 3

anyOf PromotionRuleGroupPreviousAttributes; anyOf variant 2.

- Optional: `any`.
- Undeclared: `attribute`, `currency_options`, `operator`, `values`, `all`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1.attribute

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1.attribute variant 1

anyOf variant 1: Field the rule tests. The attribute fixes the value type and the operators that are legal for it: money attributes accept comparison operators but not eq or in, booleans accept eq only, and so on. The full attribute/type/operator matrix is machine-readable in x-flint-rule-attributes on this schema. metadata.<key> reads a string from the customer's metadata and accepts the string operators. A disallowed operator returns `400 INVALID_REQUEST` naming the operator, and the message lists the operators the attribute allows. customer.paid_order_count counts the customer's other orders in the same merchant and environment, with live and test mode counted separately, that have at least one successfully settled payment above zero, including partial payments, or are completed zero-total orders, including orders completed with a 100% promotion or gift card. Later refunds and disputes do not remove an order. The current order, failed, canceled, or expired attempts, unpaid drafts, and unpaid open invoices do not count. Guest purchases linked through link_guest_purchases count; unlinked guest orders are never matched by email. The order's customer takes precedence over a checkout session's merchant-named or email-verified customer; typed email alone does not identify a customer. Without an identified customer the promotion is declined with customer_required. Combine eq 0 with max_uses_per_customer: 1 for a first-order guarantee across concurrent checkouts..

- Value shape: string. Field the rule tests. The attribute fixes the value type and the operators that are legal for it: money attributes accept comparison operators but not eq or in, booleans accept eq only, and so on. The full attribute/type/operator matrix is machine-readable in x-flint-rule-attributes on this schema. metadata.<key> reads a string from the customer's metadata and accepts the string operators. A disallowed operator returns `400 INVALID_REQUEST` naming the operator, and the message lists the operators the attribute allows. customer.paid_order_count counts the customer's other orders in the same merchant and environment, with live and test mode counted separately, that have at least one successfully settled payment above zero, including partial payments, or are completed zero-total orders, including orders completed with a 100% promotion or gift card. Later refunds and disputes do not remove an order. The current order, failed, canceled, or expired attempts, unpaid drafts, and unpaid open invoices do not count. Guest purchases linked through link_guest_purchases count; unlinked guest orders are never matched by email. The order's customer takes precedence over a checkout session's merchant-named or email-verified customer; typed email alone does not identify a customer. Without an identified customer the promotion is declined with customer_required. Combine eq 0 with max_uses_per_customer: 1 for a first-order guarantee across concurrent checkouts. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1.attribute variant 2

anyOf variant 2.

- Value shape: null. Field the rule tests. The attribute fixes the value type and the operators that are legal for it: money attributes accept comparison operators but not eq or in, booleans accept eq only, and so on. The full attribute/type/operator matrix is machine-readable in x-flint-rule-attributes on this schema. metadata.<key> reads a string from the customer's metadata and accepts the string operators. A disallowed operator returns `400 INVALID_REQUEST` naming the operator, and the message lists the operators the attribute allows. customer.paid_order_count counts the customer's other orders in the same merchant and environment, with live and test mode counted separately, that have at least one successfully settled payment above zero, including partial payments, or are completed zero-total orders, including orders completed with a 100% promotion or gift card. Later refunds and disputes do not remove an order. The current order, failed, canceled, or expired attempts, unpaid drafts, and unpaid open invoices do not count. Guest purchases linked through link_guest_purchases count; unlinked guest orders are never matched by email. The order's customer takes precedence over a checkout session's merchant-named or email-verified customer; typed email alone does not identify a customer. Without an identified customer the promotion is declined with customer_required. Combine eq 0 with max_uses_per_customer: 1 for a first-order guarantee across concurrent checkouts. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1.currency_options

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1.currency_options variant 1

anyOf variant 1.

- Value shape: Map of [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes). Alternative thresholds for money-valued rules, keyed by currency code. Each Money currency must match its key. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1.currency_options variant 2

anyOf variant 2.

- Value shape: null. Alternative thresholds for money-valued rules, keyed by currency code. Each Money currency must match its key. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1.operator

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1.operator variant 1

anyOf variant 1: Comparison to apply to the attribute. The attribute determines which operators are allowed..

- Value shape: string. Comparison to apply to the attribute. The attribute determines which operators are allowed. Values: `"eq"`, `"ne"`, `"gt"`, `"gte"`, `"lt"`, `"lte"`, `"in"`, `"contains"`, `"is_defined"`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1.operator variant 2

anyOf variant 2.

- Value shape: null. Comparison to apply to the attribute. The attribute determines which operators are allowed. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1.values

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1.values variant 1

anyOf variant 1: Comparison values with the type required by the attribute. Omit for is_defined, which tests whether the attribute is present..

- Value shape: (Array of (((string or number or boolean or [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes))) and (string or number or boolean or [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes)))). Comparison values with the type required by the attribute. Omit for is_defined, which tests whether the attribute is present. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1.values variant 2

anyOf variant 2.

- Value shape: null. Comparison values with the type required by the attribute. Omit for is_defined, which tests whether the attribute is present. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1.values variant 1.[] fields 1

Rule comparison value. Use a primitive string, number, boolean, or a money object.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount` | Conditional | integer string or null | Amount in the currency's minor unit, such as cents for USD. `amount`: [declared alternatives](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributesamount). |
| `currency` | Conditional | string or null | Three-letter uppercase ISO 4217 currency code for this amount, such as USD. `currency`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesplatform_fee_rule-variant-1fixed_fee_money-variant-1currency). |

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1.values variant 1.[] fields 1 variant 1

anyOf String.

- Undeclared: `amount`, `currency`.
- Value shape: string. Rule comparison value. Use a primitive string, number, boolean, or a money object. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1.values variant 1.[] fields 1 variant 2

anyOf Number.

- Undeclared: `amount`, `currency`.
- Value shape: number. Rule comparison value. Use a primitive string, number, boolean, or a money object. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1.values variant 1.[] fields 1 variant 3

anyOf Boolean.

- Undeclared: `amount`, `currency`.
- Value shape: boolean. Rule comparison value. Use a primitive string, number, boolean, or a money object. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1.values variant 1.[] fields 1 variant 4

anyOf MoneyValuePreviousAttributes.

- Optional: `amount`, `currency`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1.values variant 1.[] fields 1 variant 4.amount

Declared alternatives: [MoneyValuePreviousAttributes.amount](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributesamount).

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 1.values variant 1.[] fields 1 variant 4.currency

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.fixed_fee_money variant 1.currency](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesplatform_fee_rule-variant-1fixed_fee_money-variant-1currency).

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 2.all

Field definitions: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all).

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 3.any

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 3.any variant 1

anyOf variant 1: Rules and nested groups of which at least one must match..

- Value shape: Array of Alternative shapes (see declared variants). Rules and nested groups of which at least one must match. Rules and nested groups of which at least one must match. minItems: `1`. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 3.any variant 2

anyOf variant 2.

- Value shape: null. Rules and nested groups of which at least one must match. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 3.any variant 1.[] fields 1

Field definitions: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all-variant-1-fields-1).

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 2.any

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 3.any](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all-variant-1-fields-1-variant-3any).

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.item_rules

Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions.

Field definitions: [shared fields](#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules).

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.item_rules variant 1

anyOf variant 1: Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions.; anyOf PromotionRuleGroupPreviousAttributes; anyOf variant 1.

- Optional: `all`.
- Undeclared: `any`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.item_rules variant 2

anyOf variant 1: Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions.; anyOf PromotionRuleGroupPreviousAttributes; anyOf variant 2.

- Optional: `any`.
- Undeclared: `all`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.item_rules variant 3, 4

anyOf variant 1: Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions.; anyOf variant 2; anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.item_rules variant 1.all

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all).

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.item_rules variant 2.any

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 3.any](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all-variant-1-fields-1-variant-3any).

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.loyalty_earning_rule_id

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.loyalty_earning_rule_id variant 1

anyOf variant 1: The owned rule ID. Omit on update to add a new rule..

- Value shape: string. The owned rule ID. Omit on update to add a new rule. The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyer_01KEZF7C00DE33BV27G0AAT1KS"`. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.loyalty_earning_rule_id variant 2

anyOf variant 2.

- Value shape: null. The owned rule ID. Omit on update to add a new rule. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.name

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.name variant 1

anyOf variant 1: Name shown to buyers. Null when the rule has no name..

- Value shape: string. Name shown to buyers. Null when the rule has no name. Name shown to buyers. Null when the rule has no name. minLength: `1`. maxLength: `255`. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.name variant 2

anyOf variant 2.

- Value shape: null. Name shown to buyers. Null when the rule has no name. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.points

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.points variant 1

anyOf variant 1: Number of points earned each time this rule awards points..

- Value shape: integer. Number of points earned each time this rule awards points. Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.points variant 2

anyOf variant 2.

- Value shape: null. Number of points earned each time this rule awards points. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.schedule

When the rule applies. Null when there is no schedule.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `ends_at` | Conditional | string or null | Time when the rule stops applying. Omit for no end time. `ends_at`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1schedule-variant-1ends_at). |
| `starts_at` | Conditional | string or null | Earliest time the rule applies. Omit for no start time. `starts_at`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1schedule-variant-1starts_at). |
| `timezone` | Conditional | string or null | IANA timezone used for display. The timestamps are absolute. `timezone`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1schedule-variant-1timezone). |

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.schedule variant 1

anyOf LoyaltyEarningSchedulePreviousAttributes.

- Optional: `ends_at`, `starts_at`, `timezone`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.schedule variant 2

anyOf variant 2.

- Undeclared: `ends_at`, `starts_at`, `timezone`.
- Value shape: null. When the rule applies. Null when there is no schedule. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.schedule variant 1.ends_at

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.schedule variant 1.ends_at variant 1

anyOf variant 1: Time when the rule stops applying. Omit for no end time..

- Value shape: string. Time when the rule stops applying. Omit for no end time. Time when the rule stops applying. Omit for no end time. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.schedule variant 1.ends_at variant 2

anyOf variant 2.

- Value shape: null. Time when the rule stops applying. Omit for no end time. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.schedule variant 1.starts_at

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.schedule variant 1.starts_at variant 1

anyOf variant 1: Earliest time the rule applies. Omit for no start time..

- Value shape: string. Earliest time the rule applies. Omit for no start time. Earliest time the rule applies. Omit for no start time. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.schedule variant 1.starts_at variant 2

anyOf variant 2.

- Value shape: null. Earliest time the rule applies. Omit for no start time. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.schedule variant 1.timezone

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.schedule variant 1.timezone variant 1

anyOf variant 1: IANA timezone used for display. The timestamps are absolute..

- Value shape: string. IANA timezone used for display. The timestamps are absolute. IANA timezone used for display. The timestamps are absolute. minLength: `1`. maxLength: `255`. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1.schedule variant 1.timezone variant 2

anyOf variant 2.

- Value shape: null. IANA timezone used for display. The timestamps are absolute. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.spend_money

Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount` | Conditional | integer string or null | Amount in cents required to earn one increment of points. `amount`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1spend_money-variant-1amount). |
| `currency` | Conditional | string or null | Uses ISO 4217 currency codes. Values: `"USD"`. `currency`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1spend_money-variant-1currency). |

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.spend_money variant 1: `currency` = `"USD"`

anyOf variant 1.

- Optional: `amount`, `currency`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.spend_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.spend_money variant 1.amount

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.spend_money variant 1.amount variant 1

anyOf variant 1: Amount in cents required to earn one increment of points..

- Value shape: integer string. Amount in cents required to earn one increment of points. Amount in cents required to earn one increment of points. Use an integer string (decimal digits), not a floating-point number. Format: `int64`. minimum: `1`. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.spend_money variant 1.amount variant 2

anyOf variant 2.

- Value shape: null. Amount in cents required to earn one increment of points. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.spend_money variant 1.currency

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.spend_money variant 1.currency variant 1

anyOf variant 1: Uses ISO 4217 currency codes..

- Value shape: string. Uses ISO 4217 currency codes. Values: `"USD"`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.spend_money variant 1.currency variant 2

anyOf variant 2.

- Value shape: null. Uses ISO 4217 currency codes. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.type

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.type variant 1

anyOf variant 1: Selects how the rule earns points..

- Value shape: string. Selects how the rule earns points. Values: `"spend"`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.type variant 2

anyOf variant 2.

- Value shape: null. Selects how the rule earns points. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 2.eligibility_rules

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules).

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 2.type

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 2.type variant 1

anyOf variant 1: Selects how the rule earns points..

- Value shape: string. Selects how the rule earns points. Values: `"order"`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 2.type variant 2

anyOf variant 2.

- Value shape: null. Selects how the rule earns points. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 3.eligibility_rules

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules).

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 3.item_rules

Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories.

Field definitions: [shared fields](#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules).

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 3.item_rules variant 1

anyOf PromotionRuleGroupPreviousAttributes; anyOf variant 1.

- Optional: `all`.
- Undeclared: `any`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 3.item_rules variant 2

anyOf PromotionRuleGroupPreviousAttributes; anyOf variant 2.

- Optional: `any`.
- Undeclared: `all`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 3.item_rules variant 3

anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 3.item_rules variant 1.all

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all).

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 3.item_rules variant 2.any

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 3.any](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all-variant-1-fields-1-variant-3any).

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 3.type

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 3.type variant 1

anyOf variant 1: Selects how the rule earns points..

- Value shape: string. Selects how the rule earns points. Values: `"item"`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 3.type variant 2

anyOf variant 2.

- Value shape: null. Selects how the rule earns points. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 4.type

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 4.type variant 1

anyOf variant 1: Selects how the rule earns points..

- Value shape: string. Selects how the rule earns points. Values: `"enrollment"`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 4.type variant 2

anyOf variant 2.

- Value shape: null. Selects how the rule earns points. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.loyalty_program_id

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.loyalty_program_id variant 1

anyOf variant 1: The program's Flint ID..

- Value shape: string. The program's Flint ID. The program's Flint ID. pattern: `^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.loyalty_program_id variant 2

anyOf variant 2.

- Value shape: null. The program's Flint ID. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.metadata

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.metadata](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesmetadata).

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.name

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.name variant 1

anyOf variant 1: Name of the program shown to buyers..

- Value shape: string. Name of the program shown to buyers. Name of the program shown to buyers. minLength: `1`. maxLength: `255`. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.name variant 2

anyOf variant 2.

- Value shape: null. Name of the program shown to buyers. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.redemption_enabled

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.redemption_enabled variant 1

anyOf variant 1: Allows new reward applications while the program is active..

- Value shape: boolean. Allows new reward applications while the program is active. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.redemption_enabled variant 2

anyOf variant 2.

- Value shape: null. Allows new reward applications while the program is active. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.status

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.status variant 1

anyOf variant 1: Whether the program is active, paused, or archived..

- Value shape: string. Whether the program is active, paused, or archived. Values: `"active"`, `"inactive"`, `"archived"`.

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.status variant 2

anyOf variant 2.

- Value shape: null. Whether the program is active, paused, or archived. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.updated_at

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.updated_at variant 1

anyOf variant 1: When the resource last changed..

- Value shape: string. When the resource last changed. When the resource last changed. Format: `date-time`. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.updated_at variant 2

anyOf variant 2.

- Value shape: null. When the resource last changed. 

### LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.version

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.version](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1version).

