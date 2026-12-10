[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyProgramResponse

A response containing `LoyaltyProgram` data.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | [LoyaltyProgram](../models/LoyaltyProgram.md#loyaltyprogram) | Resource, collection, or operation result returned by this request. The merchant environment's rules and settings for earning and redeeming points. `data`: [field definitions](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. `meta`: [field definitions](../models/DisputeResponse.md#disputeresponsemeta). |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. |

### LoyaltyProgramResponse.data

Resource, collection, or operation result returned by this request. The merchant environment's rules and settings for earning and redeeming points.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `automatic_enrollment_enabled` | Required | boolean | Automatically enrolls an eligible customer on their first paid order. |
| `created_at` | Required | string | When the resource was created. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `earning_enabled` | Required | boolean | Controls new order earning decisions. Existing earned points can still be taken back after refunds. |
| `earning_rules` | Required | Array of Alternative shapes (see declared variants) | Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. maxItems: `20`. `earning_rules[]`: [declared alternatives](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules). |
| `loyalty_program_id` | Required | string | The program's Flint ID. pattern: `^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyp_01KEZF7C0083JRQXG1X4BTTXX3"`. |
| `metadata` | Required | Map of string | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. Map values: maxLength: `4096`. `metadata`: [field definitions](../models/OrderResponse.md#orderresponsedatachargesmetadata). |
| `name` | Required | string | Name of the program shown to buyers. minLength: `1`. maxLength: `255`. |
| `points_name` | Required | [LoyaltyPointsName](../models/LoyaltyPointsName.md#loyaltypointsname) | The singular and plural names of the program's points. The singular and plural names buyers see for program points. |
| `redemption_enabled` | Required | boolean | Allows new reward applications while the program is active. |
| `status` | Required | string | Whether the program is active, paused, or archived. Values: `"active"`, `"inactive"`, `"archived"`. |
| `updated_at` | Required | string | When the resource last changed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `version` | Required | integer | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: `uint64`. minimum: `1`. |

### LoyaltyProgramResponse.data.earning_rules[]

An earning rule whose type determines what earns points.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Conditional | Alternative shapes (see declared variants) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. `eligibility_rules`: [declared alternatives](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules). |
| `item_rules` | Conditional | Varies by condition | `item_rules`: [declared alternatives](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1item_rules), [declared alternatives](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-3item_rules). |
| `loyalty_earning_rule_id` | Required | string | The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyer_01KEZF7C00DE33BV27G0AAT1KS"`. |
| `name` | Required | string or null | Name shown to buyers. Null when the rule has no name. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Required | [LoyaltyEarningSchedule](../models/LoyaltyEarningSchedule.md#loyaltyearningschedule) or null | When the rule applies. Null when there is no schedule. `schedule`: [declared alternatives](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rulesschedule). |
| `spend_money` | Conditional | object | Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. `spend_money`: [field definitions](../models/LoyaltyProgramEarningRulesItemSpendSpendMoney.md#loyaltyprogramearningrulesitemspendspendmoney). |
| `type` | Required | string | Selects how the rule earns points. |

### LoyaltyProgramResponse.data.earning_rules[] variant 1: `type` = `"spend"`

oneOf with type: "spend": The `spend` variant of `LoyaltyEarningRule`..

- Required: `eligibility_rules`, `item_rules`, `spend_money`.
- Constraints for `item_rules`: Alternative shapes (see declared variants) or null. Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions.
- Constraints for `type`: Values: `"spend"`.

### LoyaltyProgramResponse.data.earning_rules[] variant 2: `type` = `"order"`

oneOf with type: "order": The `order` variant of `LoyaltyEarningRule`..

- Required: `eligibility_rules`.
- Undeclared: `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"order"`.

### LoyaltyProgramResponse.data.earning_rules[] variant 3: `type` = `"item"`

oneOf with type: "item": The `item` variant of `LoyaltyEarningRule`..

- Required: `eligibility_rules`, `item_rules`.
- Undeclared: `spend_money`.
- Constraints for `item_rules`: Alternative shapes (see declared variants). Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories.
- Constraints for `type`: Values: `"item"`.

### LoyaltyProgramResponse.data.earning_rules[] variant 4: `type` = `"enrollment"`

oneOf with type: "enrollment": The `enrollment` variant of `LoyaltyEarningRule`..

- Undeclared: `eligibility_rules`, `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"enrollment"`.

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules

Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `all` | Conditional | Array of Alternative shapes (see declared variants) | Rules and nested groups that must all match. minItems: `1`. `all[]`: [declared alternatives](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules-variant-1all). |
| `any` | Conditional | Array of Alternative shapes (see declared variants) | Rules and nested groups of which at least one must match. minItems: `1`. `any[]`: [declared alternatives](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules-variant-1all). |

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1

anyOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf All.

- Required: `all`.
- Undeclared: `any`.

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 2

anyOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf Any.

- Required: `any`.
- Undeclared: `all`.

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 3

anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. 

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[]

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `attribute` | Conditional | string | Field the rule tests. The attribute fixes the value type and the operators that are legal for it: money attributes accept comparison operators but not eq or in, booleans accept eq only, and so on. The full attribute/type/operator matrix is machine-readable in x-flint-rule-attributes on this schema. metadata.&lt;key> reads a string from the customer's metadata and accepts the string operators. A disallowed operator returns `400 INVALID_REQUEST` naming the operator, and the message lists the operators the attribute allows. customer.paid_order_count counts the customer's other orders in the same merchant and environment, with live and test mode counted separately, that have at least one successfully settled payment above zero, including partial payments, or are completed zero-total orders, including orders completed with a 100% promotion or gift card. Later refunds and disputes do not remove an order. The current order, failed, canceled, or expired attempts, unpaid drafts, and unpaid open invoices do not count. Guest purchases linked through link_guest_purchases count; unlinked guest orders are never matched by email. The order's customer takes precedence over a checkout session's merchant-named or email-verified customer; typed email alone does not identify a customer. Without an identified customer the promotion is declined with customer_required. Combine eq 0 with max_uses_per_customer: 1 for a first-order guarantee across concurrent checkouts. |
| `currency_options` | Conditional | Map of [MoneyValue](../models/MoneyValue.md#moneyvalue) | Alternative thresholds for money-valued rules, keyed by currency code. Each Money currency must match its key. |
| `operator` | Conditional | string | Comparison to apply to the attribute. The attribute determines which operators are allowed. Values: `"eq"`, `"ne"`, `"gt"`, `"gte"`, `"lt"`, `"lte"`, `"in"`, `"contains"`, `"is_defined"`. |
| `values` | Conditional | Array of (string or number or boolean or [MoneyValue](../models/MoneyValue.md#moneyvalue)) | Comparison values with the type required by the attribute. Omit for is_defined, which tests whether the attribute is present. `values[]`: [declared alternatives](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules-variant-1all-variant-1values). |
| `all` | Conditional | Array of Alternative shapes (see declared variants) | Rules and nested groups that must all match. minItems: `1`. `all[]`: [declared alternatives](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules-variant-1all-variant-2all). |
| `any` | Conditional | Array of Alternative shapes (see declared variants) | Rules and nested groups of which at least one must match. minItems: `1`. `any[]`: [declared alternatives](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules-variant-1all-variant-2all). |

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 1

oneOf PromotionRule: One condition in a promotion rule group, which tests an attribute with an operator and values..

- Required: `attribute`, `operator`.
- Optional: `currency_options`, `values`.
- Undeclared: `all`, `any`.

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 2

oneOf PromotionRuleGroup; oneOf All.

- Required: `all`.
- Undeclared: `attribute`, `currency_options`, `operator`, `values`, `any`.

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 3

oneOf PromotionRuleGroup; oneOf Any.

- Required: `any`.
- Undeclared: `attribute`, `currency_options`, `operator`, `values`, `all`.

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 1.values[]

Rule comparison value. Use a primitive string, number, boolean, or a money object.

Field definitions: [shared fields](PromotionRuleValueInput.md#promotionrulevalueinput).

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 1.values[] variant 1

oneOf String.

- Undeclared: `amount`, `currency`.
- Value shape: string. Rule comparison value. Use a primitive string, number, boolean, or a money object. 

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 1.values[] variant 2

oneOf Number.

- Undeclared: `amount`, `currency`.
- Value shape: number. Rule comparison value. Use a primitive string, number, boolean, or a money object. 

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 1.values[] variant 3

oneOf Boolean.

- Undeclared: `amount`, `currency`.
- Value shape: boolean. Rule comparison value. Use a primitive string, number, boolean, or a money object. 

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 1.values[] variant 4

oneOf MoneyValue: Monetary amount represented as integer minor units plus an ISO 4217 currency code..

- Required: `amount`, `currency`.

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 2.all[]

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `attribute` | Conditional | string | Field the rule tests. The attribute fixes the value type and the operators that are legal for it: money attributes accept comparison operators but not eq or in, booleans accept eq only, and so on. The full attribute/type/operator matrix is machine-readable in x-flint-rule-attributes on this schema. metadata.&lt;key> reads a string from the customer's metadata and accepts the string operators. A disallowed operator returns `400 INVALID_REQUEST` naming the operator, and the message lists the operators the attribute allows. customer.paid_order_count counts the customer's other orders in the same merchant and environment, with live and test mode counted separately, that have at least one successfully settled payment above zero, including partial payments, or are completed zero-total orders, including orders completed with a 100% promotion or gift card. Later refunds and disputes do not remove an order. The current order, failed, canceled, or expired attempts, unpaid drafts, and unpaid open invoices do not count. Guest purchases linked through link_guest_purchases count; unlinked guest orders are never matched by email. The order's customer takes precedence over a checkout session's merchant-named or email-verified customer; typed email alone does not identify a customer. Without an identified customer the promotion is declined with customer_required. Combine eq 0 with max_uses_per_customer: 1 for a first-order guarantee across concurrent checkouts. |
| `currency_options` | Conditional | Map of [MoneyValue](../models/MoneyValue.md#moneyvalue) | Alternative thresholds for money-valued rules, keyed by currency code. Each Money currency must match its key. |
| `operator` | Conditional | string | Comparison to apply to the attribute. The attribute determines which operators are allowed. Values: `"eq"`, `"ne"`, `"gt"`, `"gte"`, `"lt"`, `"lte"`, `"in"`, `"contains"`, `"is_defined"`. |
| `values` | Conditional | Array of (string or number or boolean or [MoneyValue](../models/MoneyValue.md#moneyvalue)) | Comparison values with the type required by the attribute. Omit for is_defined, which tests whether the attribute is present. `values[]`: [declared alternatives](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules-variant-1all-variant-1values). |
| `all` | Conditional | Array of Alternative shapes (see declared variants) | Rules and nested groups that must all match. minItems: `1`. `all[]`: [field definitions](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules-variant-1all). |
| `any` | Conditional | Array of Alternative shapes (see declared variants) | Rules and nested groups of which at least one must match. minItems: `1`. `any[]`: [field definitions](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules-variant-1all). |

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 2.all[] variant 1

oneOf PromotionRule: One condition in a promotion rule group, which tests an attribute with an operator and values..

- Required: `attribute`, `operator`.
- Optional: `currency_options`, `values`.
- Undeclared: `all`, `any`.

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 2.all[] variant 2

oneOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf All.

- Required: `all`.
- Undeclared: `attribute`, `currency_options`, `operator`, `values`, `any`.

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 2.all[] variant 3

oneOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf Any.

- Required: `any`.
- Undeclared: `attribute`, `currency_options`, `operator`, `values`, `all`.

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 2.all[] variant 1.values[]

Declared alternatives: [LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 1.values[]](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules-variant-1all-variant-1values).

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 2.all[] variant 2.all[]

Field definitions: [LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[]](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules-variant-1all).

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 2.all[] variant 3.any[]

Field definitions: [LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[]](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules-variant-1all).

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 3.any[]

Declared alternatives: [LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 2.all[]](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules-variant-1all-variant-2all).

### LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 2.any[]

Declared alternatives: [LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[]](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules-variant-1all).

### LoyaltyProgramResponse.data.earning_rules[] variant 1.item_rules

Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions.

Field definitions: [shared fields](#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules).

### LoyaltyProgramResponse.data.earning_rules[] variant 1.item_rules variant 1

anyOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf All.

- Required: `all`.
- Undeclared: `any`.

### LoyaltyProgramResponse.data.earning_rules[] variant 1.item_rules variant 2

anyOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf Any.

- Required: `any`.
- Undeclared: `all`.

### LoyaltyProgramResponse.data.earning_rules[] variant 1.item_rules variant 3

anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions. 

### LoyaltyProgramResponse.data.earning_rules[] variant 1.item_rules variant 1.all[]

Declared alternatives: [LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[]](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules-variant-1all).

### LoyaltyProgramResponse.data.earning_rules[] variant 1.item_rules variant 2.any[]

Declared alternatives: [LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[]](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules-variant-1all).

### LoyaltyProgramResponse.data.earning_rules[].schedule

When the rule applies. Null when there is no schedule.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `ends_at` | Conditional | string | Time when the rule stops applying. Omit for no end time. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `starts_at` | Conditional | string | Earliest time the rule applies. Omit for no start time. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `timezone` | Conditional | string | IANA timezone used for display. The timestamps are absolute. minLength: `1`. maxLength: `255`. |

### LoyaltyProgramResponse.data.earning_rules[].schedule variant 1

anyOf LoyaltyEarningSchedule: The time window in which an earning rule applies..

- Optional: `ends_at`, `starts_at`, `timezone`.

### LoyaltyProgramResponse.data.earning_rules[].schedule variant 2

anyOf variant 2.

- Undeclared: `ends_at`, `starts_at`, `timezone`.
- Value shape: null. When the rule applies. Null when there is no schedule. 

### LoyaltyProgramResponse.data.earning_rules[] variant 1.spend_money

Field definitions: [LoyaltyProgramEarningRulesItemSpendSpendMoney](../models/LoyaltyProgramEarningRulesItemSpendSpendMoney.md#loyaltyprogramearningrulesitemspendspendmoney).

### LoyaltyProgramResponse.data.earning_rules[] variant 2.eligibility_rules

Declared alternatives: [LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules).

### LoyaltyProgramResponse.data.earning_rules[] variant 3.eligibility_rules

Declared alternatives: [LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules).

### LoyaltyProgramResponse.data.earning_rules[] variant 3.item_rules

Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `all` | Conditional | Array of Alternative shapes (see declared variants) | Rules and nested groups that must all match. minItems: `1`. `all[]`: [declared alternatives](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules-variant-1all-variant-2all). |
| `any` | Conditional | Array of Alternative shapes (see declared variants) | Rules and nested groups of which at least one must match. minItems: `1`. `any[]`: [declared alternatives](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules-variant-1all-variant-2all). |

### LoyaltyProgramResponse.data.earning_rules[] variant 3.item_rules variant 1

oneOf All.

- Required: `all`.
- Undeclared: `any`.

### LoyaltyProgramResponse.data.earning_rules[] variant 3.item_rules variant 2

oneOf Any.

- Required: `any`.
- Undeclared: `all`.

### LoyaltyProgramResponse.data.earning_rules[] variant 3.item_rules variant 1.all[]

Declared alternatives: [LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 2.all[]](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules-variant-1all-variant-2all).

### LoyaltyProgramResponse.data.earning_rules[] variant 3.item_rules variant 2.any[]

Declared alternatives: [LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules variant 1.all[] variant 2.all[]](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules-variant-1all-variant-2all).

### LoyaltyProgramResponse.data.metadata

Field definitions: [OrderResponse.data.charges[].metadata](../models/OrderResponse.md#orderresponsedatachargesmetadata).

### LoyaltyProgramResponse.meta

Field definitions: [DisputeResponse.meta](../models/DisputeResponse.md#disputeresponsemeta).

