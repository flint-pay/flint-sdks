[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BuyerLoyaltyEarningRule

The earning rule details visible to buyers.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `item_rules` | Conditional | Varies by condition | `item_rules`: [declared alternatives](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules). |
| `loyalty_earning_rule_id` | Required | string | The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyer_01KEZF7C00DE33BV27G0AAT1KS"`. |
| `name` | Required | string or null | Name shown to buyers. Null when the rule has no name. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Required | [PromotionSchedule](../models/PromotionSchedule.md#promotionschedule) or null | When the rule applies. Null when there is no schedule. `schedule`: [declared alternatives](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningruleschedule). |
| `spend_money` | Conditional | object | Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. `spend_money`: [field definitions](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1spend_money). |
| `type` | Required | string | Selects how the rule earns points. |

### BuyerLoyaltyEarningRule variant 1: `type` = `"spend"`

oneOf with type: "spend": The `spend` variant of `BuyerLoyaltyEarningRule`..

- Required: `item_rules`, `spend_money`.
- Constraints for `item_rules`: [PromotionRuleGroup](../models/PromotionRuleGroup.md#promotionrulegroup) or null. Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions.
- Constraints for `type`: Values: `"spend"`.

### BuyerLoyaltyEarningRule variant 2: `type` = `"order"`

oneOf with type: "order": The `order` variant of `BuyerLoyaltyEarningRule`..

- Undeclared: `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"order"`.

### BuyerLoyaltyEarningRule variant 3: `type` = `"item"`

oneOf with type: "item": The `item` variant of `BuyerLoyaltyEarningRule`..

- Required: `item_rules`.
- Undeclared: `spend_money`.
- Constraints for `item_rules`: [PromotionRuleGroup](../models/PromotionRuleGroup.md#promotionrulegroup). Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories.
- Constraints for `type`: Values: `"item"`.

### BuyerLoyaltyEarningRule variant 4: `type` = `"enrollment"`

oneOf with type: "enrollment": The `enrollment` variant of `BuyerLoyaltyEarningRule`..

- Undeclared: `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"enrollment"`.

### BuyerLoyaltyEarningRule variant 1.item_rules

Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `all` | Conditional | Array of ([PromotionRule](../models/PromotionRule.md#promotionrule) or [PromotionRuleGroup](../models/PromotionRuleGroup.md#promotionrulegroup)) | Rules and nested groups that must all match. minItems: `1`. `all[]`: [declared alternatives](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules-variant-1all). |
| `any` | Conditional | Array of ([PromotionRule](../models/PromotionRule.md#promotionrule) or [PromotionRuleGroup](../models/PromotionRuleGroup.md#promotionrulegroup)) | Rules and nested groups of which at least one must match. minItems: `1`. `any[]`: [declared alternatives](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules-variant-1all). |

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1

anyOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf All.

- Required: `all`.
- Undeclared: `any`.

### BuyerLoyaltyEarningRule variant 1.item_rules variant 2

anyOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf Any.

- Required: `any`.
- Undeclared: `all`.

### BuyerLoyaltyEarningRule variant 1.item_rules variant 3

anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions. 

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[]

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `attribute` | Conditional | string | Field the rule tests. The attribute fixes the value type and the operators that are legal for it: money attributes accept comparison operators but not eq or in, booleans accept eq only, and so on. The full attribute/type/operator matrix is machine-readable in x-flint-rule-attributes on this schema. metadata.&lt;key> reads a string from the customer's metadata and accepts the string operators. A disallowed operator returns `400 INVALID_REQUEST` naming the operator, and the message lists the operators the attribute allows. customer.paid_order_count counts the customer's other orders in the same merchant and environment, with live and test mode counted separately, that have at least one successfully settled payment above zero, including partial payments, or are completed zero-total orders, including orders completed with a 100% promotion or gift card. Later refunds and disputes do not remove an order. The current order, failed, canceled, or expired attempts, unpaid drafts, and unpaid open invoices do not count. Guest purchases linked through link_guest_purchases count; unlinked guest orders are never matched by email. The order's customer takes precedence over a checkout session's merchant-named or email-verified customer; typed email alone does not identify a customer. Without an identified customer the promotion is declined with customer_required. Combine eq 0 with max_uses_per_customer: 1 for a first-order guarantee across concurrent checkouts. |
| `currency_options` | Conditional | Map of [MoneyValue](../models/MoneyValue.md#moneyvalue) | Alternative thresholds for money-valued rules, keyed by currency code. Each Money currency must match its key. `currency_options{}`: [field definitions](../models/BuyerCheckoutSession.md#buyercheckoutsessiontipsmart_tip_money_options). |
| `operator` | Conditional | string | Comparison to apply to the attribute. The attribute determines which operators are allowed. Values: `"eq"`, `"ne"`, `"gt"`, `"gte"`, `"lt"`, `"lte"`, `"in"`, `"contains"`, `"is_defined"`. |
| `values` | Conditional | Array of [PromotionRuleValue](../models/PromotionRuleValue.md#promotionrulevalue) | Comparison values with the type required by the attribute. Omit for is_defined, which tests whether the attribute is present. `values[]`: [declared alternatives](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules-variant-1all-variant-1values). |
| `all` | Conditional | Array of ([PromotionRule](../models/PromotionRule.md#promotionrule) or [PromotionRuleGroup](../models/PromotionRuleGroup.md#promotionrulegroup)) | Rules and nested groups that must all match. minItems: `1`. `all[]`: [declared alternatives](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules-variant-1all-variant-2all). |
| `any` | Conditional | Array of ([PromotionRule](../models/PromotionRule.md#promotionrule) or [PromotionRuleGroup](../models/PromotionRuleGroup.md#promotionrulegroup)) | Rules and nested groups of which at least one must match. minItems: `1`. `any[]`: [declared alternatives](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules-variant-1all-variant-2all). |

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 1

oneOf PromotionRule: One condition in a promotion rule group, which tests an attribute with an operator and values..

- Required: `attribute`, `operator`.
- Optional: `currency_options`, `values`.
- Undeclared: `all`, `any`.

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 2

oneOf PromotionRuleGroup; oneOf All.

- Required: `all`.
- Undeclared: `attribute`, `currency_options`, `operator`, `values`, `any`.

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 3

oneOf PromotionRuleGroup; oneOf Any.

- Required: `any`.
- Undeclared: `attribute`, `currency_options`, `operator`, `values`, `all`.

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 1.currency_options{}

Field definitions: [BuyerCheckoutSession.tip.smart_tip_money_options[]](../models/BuyerCheckoutSession.md#buyercheckoutsessiontipsmart_tip_money_options).

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 1.values[]

Rule comparison value. Use a primitive string, number, boolean, or a money object.

Field definitions: [shared fields](PromotionRuleValue.md#promotionrulevalue).

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 1.values[] variant 1

oneOf String.

- Undeclared: `amount`, `currency`.
- Value shape: string. Rule comparison value. Use a primitive string, number, boolean, or a money object. 

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 1.values[] variant 2

oneOf Number.

- Undeclared: `amount`, `currency`.
- Value shape: number. Rule comparison value. Use a primitive string, number, boolean, or a money object. 

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 1.values[] variant 3

oneOf Boolean.

- Undeclared: `amount`, `currency`.
- Value shape: boolean. Rule comparison value. Use a primitive string, number, boolean, or a money object. 

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 1.values[] variant 4

oneOf MoneyValue: Monetary amount represented as integer minor units plus an ISO 4217 currency code..

- Required: `amount`, `currency`.

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 2.all[]

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `attribute` | Conditional | string | Field the rule tests. The attribute fixes the value type and the operators that are legal for it: money attributes accept comparison operators but not eq or in, booleans accept eq only, and so on. The full attribute/type/operator matrix is machine-readable in x-flint-rule-attributes on this schema. metadata.&lt;key> reads a string from the customer's metadata and accepts the string operators. A disallowed operator returns `400 INVALID_REQUEST` naming the operator, and the message lists the operators the attribute allows. customer.paid_order_count counts the customer's other orders in the same merchant and environment, with live and test mode counted separately, that have at least one successfully settled payment above zero, including partial payments, or are completed zero-total orders, including orders completed with a 100% promotion or gift card. Later refunds and disputes do not remove an order. The current order, failed, canceled, or expired attempts, unpaid drafts, and unpaid open invoices do not count. Guest purchases linked through link_guest_purchases count; unlinked guest orders are never matched by email. The order's customer takes precedence over a checkout session's merchant-named or email-verified customer; typed email alone does not identify a customer. Without an identified customer the promotion is declined with customer_required. Combine eq 0 with max_uses_per_customer: 1 for a first-order guarantee across concurrent checkouts. |
| `currency_options` | Conditional | Map of [MoneyValue](../models/MoneyValue.md#moneyvalue) | Alternative thresholds for money-valued rules, keyed by currency code. Each Money currency must match its key. `currency_options{}`: [field definitions](../models/BuyerCheckoutSession.md#buyercheckoutsessiontipsmart_tip_money_options). |
| `operator` | Conditional | string | Comparison to apply to the attribute. The attribute determines which operators are allowed. Values: `"eq"`, `"ne"`, `"gt"`, `"gte"`, `"lt"`, `"lte"`, `"in"`, `"contains"`, `"is_defined"`. |
| `values` | Conditional | Array of [PromotionRuleValue](../models/PromotionRuleValue.md#promotionrulevalue) | Comparison values with the type required by the attribute. Omit for is_defined, which tests whether the attribute is present. `values[]`: [declared alternatives](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules-variant-1all-variant-1values). |
| `all` | Conditional | Array of ([PromotionRule](../models/PromotionRule.md#promotionrule) or [PromotionRuleGroup](../models/PromotionRuleGroup.md#promotionrulegroup)) | Rules and nested groups that must all match. minItems: `1`. `all[]`: [field definitions](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules-variant-1all). |
| `any` | Conditional | Array of ([PromotionRule](../models/PromotionRule.md#promotionrule) or [PromotionRuleGroup](../models/PromotionRuleGroup.md#promotionrulegroup)) | Rules and nested groups of which at least one must match. minItems: `1`. `any[]`: [field definitions](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules-variant-1all). |

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 2.all[] variant 1

oneOf PromotionRule: One condition in a promotion rule group, which tests an attribute with an operator and values..

- Required: `attribute`, `operator`.
- Optional: `currency_options`, `values`.
- Undeclared: `all`, `any`.

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 2.all[] variant 2

oneOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf All.

- Required: `all`.
- Undeclared: `attribute`, `currency_options`, `operator`, `values`, `any`.

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 2.all[] variant 3

oneOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf Any.

- Required: `any`.
- Undeclared: `attribute`, `currency_options`, `operator`, `values`, `all`.

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 2.all[] variant 1.currency_options{}

Field definitions: [BuyerCheckoutSession.tip.smart_tip_money_options[]](../models/BuyerCheckoutSession.md#buyercheckoutsessiontipsmart_tip_money_options).

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 2.all[] variant 1.values[]

Declared alternatives: [BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 1.values[]](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules-variant-1all-variant-1values).

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 2.all[] variant 2.all[]

Field definitions: [BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[]](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules-variant-1all).

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 2.all[] variant 3.any[]

Field definitions: [BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[]](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules-variant-1all).

### BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 3.any[]

Declared alternatives: [BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[] variant 2.all[]](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules-variant-1all-variant-2all).

### BuyerLoyaltyEarningRule variant 1.item_rules variant 2.any[]

Declared alternatives: [BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[]](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules-variant-1all).

### BuyerLoyaltyEarningRule.schedule

When the rule applies. Null when there is no schedule.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `ends_at` | Conditional | string | Time when the rule stops applying. Omit for no end time. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `starts_at` | Conditional | string | Earliest time the rule applies. Omit for no start time. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `timezone` | Conditional | string | IANA timezone used for display. The timestamps are absolute. minLength: `1`. maxLength: `255`. |

### BuyerLoyaltyEarningRule.schedule variant 1

anyOf LoyaltyEarningSchedule: The time window in which an earning rule applies..

- Optional: `ends_at`, `starts_at`, `timezone`.

### BuyerLoyaltyEarningRule.schedule variant 2

anyOf variant 2.

- Undeclared: `ends_at`, `starts_at`, `timezone`.
- Value shape: null. When the rule applies. Null when there is no schedule. 

### BuyerLoyaltyEarningRule variant 1.spend_money

Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount` | Required | integer string | Amount in cents required to earn one increment of points. Use an integer string (decimal digits), not a floating-point number. Format: `int64`. minimum: `1`. |
| `currency` | Required | string | Uses ISO 4217 currency codes. Values: `"USD"`. |

