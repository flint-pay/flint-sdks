[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyEarningRuleCreateRequest

An earning rule whose type determines what earns points.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Conditional | [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. `eligibility_rules`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules). |
| `item_rules` | Conditional | Varies by condition | Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. `item_rules`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1item_rules). |
| `name` | Optional | string or null | Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Optional | [PromotionSchedule](../models/PromotionSchedule.md#promotionschedule) or null | When the rule applies. Null when there is no schedule. `schedule`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequestschedule). |
| `spend_money` | Conditional | object | Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. `spend_money`: [field definitions](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1spend_money). |
| `type` | Required | string | Selects how the rule earns points. |

### LoyaltyEarningRuleCreateRequest variant 1: `type` = `"spend"`

oneOf with type: "spend": The `spend` variant of `LoyaltyEarningRuleCreateInput`..

- Required: `spend_money`.
- Optional: `eligibility_rules`, `item_rules`.
- Constraints for `item_rules`: [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest) or null.
- Constraints for `type`: Values: `"spend"`.

### LoyaltyEarningRuleCreateRequest variant 2: `type` = `"order"`

oneOf with type: "order": The `order` variant of `LoyaltyEarningRuleCreateInput`..

- Optional: `eligibility_rules`.
- Undeclared: `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"order"`.

### LoyaltyEarningRuleCreateRequest variant 3: `type` = `"item"`

oneOf with type: "item": The `item` variant of `LoyaltyEarningRuleCreateInput`..

- Required: `item_rules`.
- Optional: `eligibility_rules`.
- Undeclared: `spend_money`.
- Constraints for `item_rules`: [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest).
- Constraints for `type`: Values: `"item"`.

### LoyaltyEarningRuleCreateRequest variant 4: `type` = `"enrollment"`

oneOf with type: "enrollment": The `enrollment` variant of `LoyaltyEarningRuleCreateInput`..

- Undeclared: `eligibility_rules`, `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"enrollment"`.

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules

Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `all` | Conditional | Array of ([PromotionRule](../models/PromotionRule.md#promotionrule) or [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest)) | Rules and nested groups that must all match. minItems: `1`. `all[]`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules-variant-1all). |
| `any` | Conditional | Array of ([PromotionRule](../models/PromotionRule.md#promotionrule) or [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest)) | Rules and nested groups of which at least one must match. minItems: `1`. `any[]`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules-variant-1all). |

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1

anyOf PromotionRuleGroupRequest: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf All.

- Required: `all`.
- Undeclared: `any`.

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 2

anyOf PromotionRuleGroupRequest: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf Any.

- Required: `any`.
- Undeclared: `all`.

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 3

anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. 

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[]

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `attribute` | Conditional | string | Field the rule tests. The attribute fixes the value type and the operators that are legal for it: money attributes accept comparison operators but not eq or in, booleans accept eq only, and so on. The full attribute/type/operator matrix is machine-readable in x-flint-rule-attributes on this schema. metadata.&lt;key> reads a string from the customer's metadata and accepts the string operators. A disallowed operator returns `400 INVALID_REQUEST` naming the operator, and the message lists the operators the attribute allows. customer.paid_order_count counts the customer's other orders in the same merchant and environment, with live and test mode counted separately, that have at least one successfully settled payment above zero, including partial payments, or are completed zero-total orders, including orders completed with a 100% promotion or gift card. Later refunds and disputes do not remove an order. The current order, failed, canceled, or expired attempts, unpaid drafts, and unpaid open invoices do not count. Guest purchases linked through link_guest_purchases count; unlinked guest orders are never matched by email. The order's customer takes precedence over a checkout session's merchant-named or email-verified customer; typed email alone does not identify a customer. Without an identified customer the promotion is declined with customer_required. Combine eq 0 with max_uses_per_customer: 1 for a first-order guarantee across concurrent checkouts. minLength: `1`. |
| `currency_options` | Conditional | Map of [MoneyValue](../models/MoneyValue.md#moneyvalue) | Alternative thresholds for money-valued rules, keyed by currency code. Each Money currency must match its key. `currency_options{}`: [field definitions](../models/BuyerCheckoutSession.md#buyercheckoutsessiontipsmart_tip_money_options). |
| `operator` | Conditional | string | Comparison to apply to the attribute. The attribute determines which operators are allowed. Values: `"eq"`, `"ne"`, `"gt"`, `"gte"`, `"lt"`, `"lte"`, `"in"`, `"contains"`, `"is_defined"`. |
| `values` | Conditional | Array of [PromotionRuleValue](../models/PromotionRuleValue.md#promotionrulevalue) | Comparison values with the type required by the attribute. Omit for is_defined, which tests whether the attribute is present. `values[]`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules-variant-1all-variant-1values). |
| `all` | Conditional | Array of ([PromotionRule](../models/PromotionRule.md#promotionrule) or [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest)) | Rules and nested groups that must all match. minItems: `1`. `all[]`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules-variant-1all-variant-2all). |
| `any` | Conditional | Array of ([PromotionRule](../models/PromotionRule.md#promotionrule) or [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest)) | Rules and nested groups of which at least one must match. minItems: `1`. `any[]`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules-variant-1all-variant-2all). |

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 1

oneOf PromotionRuleRequest: One condition you set in a promotion rule group, which tests an attribute with an operator and values..

- Required: `attribute`, `operator`.
- Optional: `currency_options`, `values`.
- Undeclared: `all`, `any`.

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 2

oneOf PromotionRuleGroupRequest; oneOf All.

- Required: `all`.
- Undeclared: `attribute`, `currency_options`, `operator`, `values`, `any`.

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 3

oneOf PromotionRuleGroupRequest; oneOf Any.

- Required: `any`.
- Undeclared: `attribute`, `currency_options`, `operator`, `values`, `all`.

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 1.currency_options{}

Field definitions: [BuyerCheckoutSession.tip.smart_tip_money_options[]](../models/BuyerCheckoutSession.md#buyercheckoutsessiontipsmart_tip_money_options).

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 1.values[]

Rule comparison value. Use a primitive string, number, boolean, or a money object.

Field definitions: [shared fields](PromotionRuleValue.md#promotionrulevalue).

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 1.values[] variant 1

oneOf String.

- Undeclared: `amount`, `currency`.
- Value shape: string. Rule comparison value. Use a primitive string, number, boolean, or a money object. minLength: `1`. 

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 1.values[] variant 2

oneOf Number.

- Undeclared: `amount`, `currency`.
- Value shape: number. Rule comparison value. Use a primitive string, number, boolean, or a money object. 

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 1.values[] variant 3

oneOf Boolean.

- Undeclared: `amount`, `currency`.
- Value shape: boolean. Rule comparison value. Use a primitive string, number, boolean, or a money object. 

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 1.values[] variant 4

oneOf MoneyValue: Monetary amount represented as integer minor units plus an ISO 4217 currency code..

- Required: `amount`, `currency`.

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 2.all[]

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `attribute` | Conditional | string | Field the rule tests. The attribute fixes the value type and the operators that are legal for it: money attributes accept comparison operators but not eq or in, booleans accept eq only, and so on. The full attribute/type/operator matrix is machine-readable in x-flint-rule-attributes on this schema. metadata.&lt;key> reads a string from the customer's metadata and accepts the string operators. A disallowed operator returns `400 INVALID_REQUEST` naming the operator, and the message lists the operators the attribute allows. customer.paid_order_count counts the customer's other orders in the same merchant and environment, with live and test mode counted separately, that have at least one successfully settled payment above zero, including partial payments, or are completed zero-total orders, including orders completed with a 100% promotion or gift card. Later refunds and disputes do not remove an order. The current order, failed, canceled, or expired attempts, unpaid drafts, and unpaid open invoices do not count. Guest purchases linked through link_guest_purchases count; unlinked guest orders are never matched by email. The order's customer takes precedence over a checkout session's merchant-named or email-verified customer; typed email alone does not identify a customer. Without an identified customer the promotion is declined with customer_required. Combine eq 0 with max_uses_per_customer: 1 for a first-order guarantee across concurrent checkouts. minLength: `1`. |
| `currency_options` | Conditional | Map of [MoneyValue](../models/MoneyValue.md#moneyvalue) | Alternative thresholds for money-valued rules, keyed by currency code. Each Money currency must match its key. `currency_options{}`: [field definitions](../models/BuyerCheckoutSession.md#buyercheckoutsessiontipsmart_tip_money_options). |
| `operator` | Conditional | string | Comparison to apply to the attribute. The attribute determines which operators are allowed. Values: `"eq"`, `"ne"`, `"gt"`, `"gte"`, `"lt"`, `"lte"`, `"in"`, `"contains"`, `"is_defined"`. |
| `values` | Conditional | Array of [PromotionRuleValue](../models/PromotionRuleValue.md#promotionrulevalue) | Comparison values with the type required by the attribute. Omit for is_defined, which tests whether the attribute is present. `values[]`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules-variant-1all-variant-1values). |
| `all` | Conditional | Array of ([PromotionRule](../models/PromotionRule.md#promotionrule) or [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest)) | Rules and nested groups that must all match. minItems: `1`. `all[]`: [field definitions](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules-variant-1all). |
| `any` | Conditional | Array of ([PromotionRule](../models/PromotionRule.md#promotionrule) or [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest)) | Rules and nested groups of which at least one must match. minItems: `1`. `any[]`: [field definitions](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules-variant-1all). |

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 2.all[] variant 1

oneOf PromotionRuleRequest: One condition you set in a promotion rule group, which tests an attribute with an operator and values..

- Required: `attribute`, `operator`.
- Optional: `currency_options`, `values`.
- Undeclared: `all`, `any`.

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 2.all[] variant 2

oneOf PromotionRuleGroupRequest: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf All.

- Required: `all`.
- Undeclared: `attribute`, `currency_options`, `operator`, `values`, `any`.

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 2.all[] variant 3

oneOf PromotionRuleGroupRequest: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf Any.

- Required: `any`.
- Undeclared: `attribute`, `currency_options`, `operator`, `values`, `all`.

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 2.all[] variant 1.currency_options{}

Field definitions: [BuyerCheckoutSession.tip.smart_tip_money_options[]](../models/BuyerCheckoutSession.md#buyercheckoutsessiontipsmart_tip_money_options).

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 2.all[] variant 1.values[]

Declared alternatives: [LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 1.values[]](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules-variant-1all-variant-1values).

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 2.all[] variant 2.all[]

Field definitions: [LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[]](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules-variant-1all).

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 2.all[] variant 3.any[]

Field definitions: [LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[]](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules-variant-1all).

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 3.any[]

Declared alternatives: [LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[] variant 2.all[]](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules-variant-1all-variant-2all).

### LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 2.any[]

Declared alternatives: [LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[]](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules-variant-1all).

### LoyaltyEarningRuleCreateRequest variant 1.item_rules

Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories.

Field definitions: [shared fields](#loyaltyearningrulecreaterequest-variant-1eligibility_rules).

### LoyaltyEarningRuleCreateRequest variant 1.item_rules variant 1

anyOf PromotionRuleGroupRequest: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf All.

- Required: `all`.
- Undeclared: `any`.

### LoyaltyEarningRuleCreateRequest variant 1.item_rules variant 2

anyOf PromotionRuleGroupRequest: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf Any.

- Required: `any`.
- Undeclared: `all`.

### LoyaltyEarningRuleCreateRequest variant 1.item_rules variant 3

anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. 

### LoyaltyEarningRuleCreateRequest variant 1.item_rules variant 1.all[]

Declared alternatives: [LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[]](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules-variant-1all).

### LoyaltyEarningRuleCreateRequest variant 1.item_rules variant 2.any[]

Declared alternatives: [LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[]](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules-variant-1all).

### LoyaltyEarningRuleCreateRequest.schedule

When the rule applies. Null when there is no schedule.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `ends_at` | Conditional | string | Time when the rule stops applying. Format: `date-time`. minLength: `1`. Example: `"2026-08-02T16:00:00Z"`. |
| `starts_at` | Conditional | string | Earliest time the rule applies. Format: `date-time`. minLength: `1`. Example: `"2026-08-02T16:00:00Z"`. |
| `timezone` | Conditional | string | IANA timezone used for display. minLength: `1`. maxLength: `255`. |

### LoyaltyEarningRuleCreateRequest.schedule variant 1

anyOf LoyaltyEarningScheduleRequest: Replaced as a whole: send every schedule field you want to keep..

- Optional: `ends_at`, `starts_at`, `timezone`.

### LoyaltyEarningRuleCreateRequest.schedule variant 2

anyOf variant 2.

- Undeclared: `ends_at`, `starts_at`, `timezone`.
- Value shape: null. When the rule applies. Null when there is no schedule. 

### LoyaltyEarningRuleCreateRequest variant 1.spend_money

Field definitions: [BuyerLoyaltyEarningRule variant 1.spend_money](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1spend_money).

### LoyaltyEarningRuleCreateRequest variant 2.eligibility_rules

Declared alternatives: [LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules).

### LoyaltyEarningRuleCreateRequest variant 3.eligibility_rules

Declared alternatives: [LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules).

