[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PromotionApplicationMethodPatch

Send only application_method fields to change. Omitted fields keep their stored values. Sending a different type replaces the effect with the supplied effect fields; allocation, calculation_basis, recurrence, and discounted_item_rules are preserved unless sent, and discounted_item_rules: null clears the stored rules. Money, recurrence, currency_options, and each rule group are replaced whole when present. null clears only nullable fields. discounted_item_rules cannot be null for buy_x_get_y. minProperties: `1`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `allocation` | Optional | string | How the effect is allocated. Omitted allocation keeps its stored value; it defaults by discount_class only when no allocation is stored. Changing discount_class does not reset allocation. Values: `"each"`, `"across"`. |
| `amount_off_money` | Optional | object | Positive fixed discount in the primary currency. allocation determines whether it applies to each matched item or once across the matched set. `amount_off_money`: [field definitions](../models/PromotionAmountOffMethodRequest.md#promotionamountoffmethodrequestamount_off_money). |
| `buy_min_quantity` | Optional | integer | Number of qualifying units needed for one application of a buy_x_get_y promotion. Whole-number quantity; fractional quantities are not supported. Format: `int32`. minimum: `1`. |
| `calculation_basis` | Optional | string or null | What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used by service_charge promotions; sending it there returns `400 INVALID_REQUEST`. Send null to clear it. Values: `"subtotal_pre_tax"`, `"subtotal_post_tax"`, `null`. |
| `currency_options` | Optional | Map of object or null | Alternative positive fixed discounts, keyed by currency code. Each Money currency must match its key. `currency_options{}`: [field definitions](../models/CreatePaymentLinkRequest.md#createpaymentlinkrequestdonation_suggested_amount_money_options). |
| `discounted_item_rules` | Optional | [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest) or null | Which line items receive the discount. Required for service_charge promotions, and for line_item promotions whose eligibility_rules include any non-line-item condition (for example order.subtotal or a customer condition). It is optional only when eligibility_rules consist entirely of line_item.* conditions (plus matched_items.subtotal), in which case the matched items are used as the target. Omitting it otherwise returns `400 INVALID_REQUEST` with `param` naming this field. `discounted_item_rules`: [declared alternatives](../models/PromotionApplicationMethodPatch.md#promotionapplicationmethodpatchdiscounted_item_rules). |
| `get_percent_off` | Optional | number | Percentage to discount from reward items, from 1 to 100. Use 100 to make the reward items free. minimum: `1`. maximum: `100`. multipleOf: `0.0001`. |
| `get_quantity` | Optional | integer | Maximum number of reward units discounted per application of a buy_x_get_y promotion. Whole-number quantity; fractional quantities are not supported. Format: `int32`. minimum: `1`. |
| `max_applications_per_order` | Optional | integer or null | Maximum number of times the buy_x_get_y promotion can apply to one order. Omit for no limit beyond the qualifying and reward quantities. Format: `int32`. minimum: `1`. |
| `max_discounted_quantity` | Optional | integer or null | Maximum matched units discounted, valid only for percent_off with allocation each. null clears the limit. Fields belonging to another effect return INVALID_REQUEST; send type to change effects. Format: `int32`. minimum: `1`. |
| `percent_off` | Optional | number | Percentage to discount, from 1 to 100. minimum: `1`. maximum: `100`. multipleOf: `0.0001`. |
| `qualifying_item_rules` | Optional | [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest) | Rules that identify the items counted toward buy_min_quantity for a buy_x_get_y promotion. A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups. |
| `recurrence` | Optional | [PromotionRecurrence](../models/PromotionRecurrence.md#promotionrecurrence) or null | Optional recurrence for subscription payments: once applies to the first charged payment, repeating applies for period_count charged payments, and forever applies to every payment. One-time orders apply the promotion once. `recurrence`: [declared alternatives](../models/PromotionApplicationMethodPatch.md#promotionapplicationmethodpatchrecurrence). |
| `reward_selection` | Optional | string | Which matching reward items receive the discount: the cheapest, the highest priced, or those added first to the order. Defaults to cheapest. Default: `"cheapest"`. Values: `"cheapest"`, `"highest_price"`, `"first_added"`. |
| `type` | Optional | string | Discount effect: a percentage, a fixed amount, or a discount on reward items after qualifying purchases. Values: `"percent_off"`, `"amount_off"`, `"buy_x_get_y"`. |

### PromotionApplicationMethodPatch.amount_off_money

Field definitions: [PromotionAmountOffMethodRequest.amount_off_money](../models/PromotionAmountOffMethodRequest.md#promotionamountoffmethodrequestamount_off_money).

### PromotionApplicationMethodPatch.currency_options{}

Field definitions: [CreatePaymentLinkRequest.donation_suggested_amount_money_options[]](../models/CreatePaymentLinkRequest.md#createpaymentlinkrequestdonation_suggested_amount_money_options).

### PromotionApplicationMethodPatch.discounted_item_rules

Which line items receive the discount. Required for service_charge promotions, and for line_item promotions whose eligibility_rules include any non-line-item condition (for example order.subtotal or a customer condition). It is optional only when eligibility_rules consist entirely of line_item.* conditions (plus matched_items.subtotal), in which case the matched items are used as the target. Omitting it otherwise returns `400 INVALID_REQUEST` with `param` naming this field.

Field definitions: [shared fields](LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules).

### PromotionApplicationMethodPatch.discounted_item_rules variant 1

anyOf PromotionRuleGroupRequest: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf All.

- Required: `all`.
- Undeclared: `any`.

### PromotionApplicationMethodPatch.discounted_item_rules variant 2

anyOf PromotionRuleGroupRequest: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf Any.

- Required: `any`.
- Undeclared: `all`.

### PromotionApplicationMethodPatch.discounted_item_rules variant 3

anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Which line items receive the discount. Required for service_charge promotions, and for line_item promotions whose eligibility_rules include any non-line-item condition (for example order.subtotal or a customer condition). It is optional only when eligibility_rules consist entirely of line_item.* conditions (plus matched_items.subtotal), in which case the matched items are used as the target. Omitting it otherwise returns `400 INVALID_REQUEST` with `param` naming this field. 

### PromotionApplicationMethodPatch.discounted_item_rules variant 1.all[]

Declared alternatives: [LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[]](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules-variant-1all).

### PromotionApplicationMethodPatch.discounted_item_rules variant 2.any[]

Declared alternatives: [LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[]](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules-variant-1all).

### PromotionApplicationMethodPatch.recurrence

Optional recurrence for subscription payments: once applies to the first charged payment, repeating applies for period_count charged payments, and forever applies to every payment. One-time orders apply the promotion once.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `period_count` | Conditional | integer | Number of charged payments for repeating recurrence. Omit for once and forever. minimum: `1`. |
| `type` | Conditional | string | Use once for the first charged payment, repeating for a fixed number of charged payments, or forever for every payment. period_count is required only for repeating. Values: `"once"`, `"repeating"`, `"forever"`. |

### PromotionApplicationMethodPatch.recurrence variant 1: `type` = `"once"`

anyOf PromotionRecurrenceRequest: How often a promotion's discount repeats on a subscription: once, for a number of charged payments, or forever.; oneOf with type: "once": The `once` variant of `PromotionRecurrence`..

- Condition: not (present(`period_count`)).
- Required: `type`.
- Optional: `period_count`.
- Constraints for `type`: Apply the promotion to the first charged subscription payment. Values: `"once"`.

### PromotionApplicationMethodPatch.recurrence variant 2: `type` = `"repeating"`

anyOf PromotionRecurrenceRequest: How often a promotion's discount repeats on a subscription: once, for a number of charged payments, or forever.; oneOf with type: "repeating": The `repeating` variant of `PromotionRecurrence`..

- Required: `period_count`, `type`.
- Constraints for `type`: Apply the promotion to period_count charged subscription payments. Values: `"repeating"`.

### PromotionApplicationMethodPatch.recurrence variant 3: `type` = `"forever"`

anyOf PromotionRecurrenceRequest: How often a promotion's discount repeats on a subscription: once, for a number of charged payments, or forever.; oneOf with type: "forever": The `forever` variant of `PromotionRecurrence`..

- Condition: not (present(`period_count`)).
- Required: `type`.
- Optional: `period_count`.
- Constraints for `type`: Apply the promotion to every charged subscription payment. Values: `"forever"`.

### PromotionApplicationMethodPatch.recurrence variant 4

anyOf variant 2.

- Undeclared: `period_count`, `type`.
- Value shape: null. Optional recurrence for subscription payments: once applies to the first charged payment, repeating applies for period_count charged payments, and forever applies to every payment. One-time orders apply the promotion once. 

