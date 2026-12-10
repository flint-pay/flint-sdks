[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyRewardDiscountPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `application_method` | Optional | Alternative shapes (see declared variants) or null | How the discount is calculated. `application_method`: [declared alternatives](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method). |
| `discount_class` | Optional | string or null | Whether the deal discounts the order, line items, or service charges. Values: `"order"`, `"line_item"`, `"service_charge"`. `discount_class`: [declared alternatives](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesdiscount_class). |
| `eligibility_rules` | Optional | (Alternative shapes (see declared variants) or null) or null | Conditions for applying the deal. Null when there are no additional conditions. `eligibility_rules`: [declared alternatives](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributeseligibility_rules). |

### LoyaltyRewardDiscountPreviousAttributes.application_method

How the discount is calculated.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `allocation` | Conditional | string or null | How the effect is applied across the matched items or charges. each applies the effect to every matched item independently: a fixed amount_off is charged per item (10 USD off 3 items discounts 30 USD, each capped at the item price), and a percent_off is taken from each item. across applies the effect once to the matched set as a whole: a fixed amount_off is the whole amount one time (10 USD off the group total, not prorated per item), and a percent_off is taken from the combined subtotal. For percent_off the two produce the same total and differ only in how the discount is attributed to individual line items; for amount_off they differ by the number of matched items, so set it deliberately. Defaults to each for line_item and service_charge promotions and across for order promotions. max_discounted_quantity requires each. Values: `"each"`, `"across"`. `allocation`: [declared alternatives](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-1allocation). |
| `calculation_basis` | Conditional | string or null | What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used by service_charge promotions; sending it there returns `400 INVALID_REQUEST`. Values: `"subtotal_pre_tax"`, `"subtotal_post_tax"`. `calculation_basis`: [declared alternatives](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-1calculation_basis). |
| `discounted_item_rules` | Conditional | Alternative shapes (see declared variants) or null | Which line items receive the discount. Required for service_charge promotions, and for line_item promotions whose eligibility_rules include any non-line-item condition (for example order.subtotal or a customer condition). It is optional only when eligibility_rules consist entirely of line_item.* conditions (plus matched_items.subtotal), in which case the matched items are used as the target. Omitting it otherwise returns `400 INVALID_REQUEST` with `param` naming this field. `discounted_item_rules`: [declared alternatives](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-1discounted_item_rules). |
| `max_discounted_quantity` | Conditional | integer or null | Maximum number of matched units that receive the discount. Only valid when type is percent_off, and requires allocation each. Sending it with amount_off or buy_x_get_y returns `400 INVALID_REQUEST` naming this field. Whole-number quantity; fractional quantities are not supported. Flint discounts the first matched units in line-item order (the order items were added), not the cheapest. `max_discounted_quantity`: [declared alternatives](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-1max_discounted_quantity). |
| `percent_off` | Conditional | number or null | Percentage to discount, from 1 to 100. `percent_off`: [declared alternatives](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-1percent_off). |
| `type` | Conditional | string or null | `type`: [declared alternatives](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-1type), [declared alternatives](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-2type), [declared alternatives](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-3type). |
| `amount_off_money` | Conditional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Positive fixed discount in the primary currency. allocation determines whether it applies to each matched item or once across the matched set. |
| `currency_options` | Conditional | Map of [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Alternative positive fixed discounts, keyed by currency code. Each Money currency must match its key. `currency_options`: [declared alternatives](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-2currency_options). |
| `buy_min_quantity` | Conditional | integer or null | Number of qualifying units needed for one application of a buy_x_get_y promotion. Whole-number quantity; fractional quantities are not supported. `buy_min_quantity`: [declared alternatives](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-3buy_min_quantity). |
| `get_percent_off` | Conditional | number or null | Percentage to discount from reward items, from 1 to 100. Use 100 to make the reward items free. `get_percent_off`: [declared alternatives](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-3get_percent_off). |
| `get_quantity` | Conditional | integer or null | Maximum number of reward units discounted per application of a buy_x_get_y promotion. Whole-number quantity; fractional quantities are not supported. `get_quantity`: [declared alternatives](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-3get_quantity). |
| `max_applications_per_order` | Conditional | integer or null | Maximum number of times the buy_x_get_y promotion can apply to one order. Omit for no limit beyond the qualifying and reward quantities. `max_applications_per_order`: [declared alternatives](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-3max_applications_per_order). |
| `qualifying_item_rules` | Conditional | Alternative shapes (see declared variants) or null | Rules that identify the items counted toward buy_min_quantity for a buy_x_get_y promotion. `qualifying_item_rules`: [declared alternatives](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-3qualifying_item_rules). |
| `reward_selection` | Conditional | string or null | Which matching reward items receive the discount: the cheapest, the highest priced, or those added first to the order. Defaults to cheapest. Values: `"cheapest"`, `"highest_price"`, `"first_added"`. `reward_selection`: [declared alternatives](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-3reward_selection). |

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1: `type` = `"percent_off"`

anyOf LoyaltyRewardApplicationMethodPreviousAttributes; anyOf LoyaltyRewardPercentOffMethodPreviousAttributes.

- Optional: `allocation`, `calculation_basis`, `discounted_item_rules`, `max_discounted_quantity`, `percent_off`, `type`.
- Undeclared: `amount_off_money`, `currency_options`, `buy_min_quantity`, `get_percent_off`, `get_quantity`, `max_applications_per_order`, `qualifying_item_rules`, `reward_selection`.
- Constraints for `type`: Selects the percent_off discount effect and its allowed fields. Values: `"percent_off"`.

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 2: `type` = `"amount_off"`

anyOf LoyaltyRewardApplicationMethodPreviousAttributes; anyOf LoyaltyRewardAmountOffMethodPreviousAttributes.

- Optional: `allocation`, `amount_off_money`, `calculation_basis`, `currency_options`, `discounted_item_rules`, `type`.
- Undeclared: `max_discounted_quantity`, `percent_off`, `buy_min_quantity`, `get_percent_off`, `get_quantity`, `max_applications_per_order`, `qualifying_item_rules`, `reward_selection`.
- Constraints for `type`: Selects the amount_off discount effect and its allowed fields. Values: `"amount_off"`.

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3: `type` = `"buy_x_get_y"`

anyOf LoyaltyRewardApplicationMethodPreviousAttributes; anyOf LoyaltyRewardBuyXGetYMethodPreviousAttributes.

- Optional: `allocation`, `buy_min_quantity`, `calculation_basis`, `discounted_item_rules`, `get_percent_off`, `get_quantity`, `max_applications_per_order`, `qualifying_item_rules`, `reward_selection`, `type`.
- Undeclared: `max_discounted_quantity`, `percent_off`, `amount_off_money`, `currency_options`.
- Constraints for `type`: Selects the buy_x_get_y discount effect and its allowed fields. Values: `"buy_x_get_y"`.

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 4

anyOf variant 2.

- Undeclared: `allocation`, `calculation_basis`, `discounted_item_rules`, `max_discounted_quantity`, `percent_off`, `type`, `amount_off_money`, `currency_options`, `buy_min_quantity`, `get_percent_off`, `get_quantity`, `max_applications_per_order`, `qualifying_item_rules`, `reward_selection`.
- Value shape: null. How the discount is calculated. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.allocation

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.allocation variant 1

anyOf variant 1: How the effect is applied across the matched items or charges. each applies the effect to every matched item independently: a fixed amount_off is charged per item (10 USD off 3 items discounts 30 USD, each capped at the item price), and a percent_off is taken from each item. across applies the effect once to the matched set as a whole: a fixed amount_off is the whole amount one time (10 USD off the group total, not prorated per item), and a percent_off is taken from the combined subtotal. For percent_off the two produce the same total and differ only in how the discount is attributed to individual line items; for amount_off they differ by the number of matched items, so set it deliberately. Defaults to each for line_item and service_charge promotions and across for order promotions. max_discounted_quantity requires each..

- Value shape: string. How the effect is applied across the matched items or charges. each applies the effect to every matched item independently: a fixed amount_off is charged per item (10 USD off 3 items discounts 30 USD, each capped at the item price), and a percent_off is taken from each item. across applies the effect once to the matched set as a whole: a fixed amount_off is the whole amount one time (10 USD off the group total, not prorated per item), and a percent_off is taken from the combined subtotal. For percent_off the two produce the same total and differ only in how the discount is attributed to individual line items; for amount_off they differ by the number of matched items, so set it deliberately. Defaults to each for line_item and service_charge promotions and across for order promotions. max_discounted_quantity requires each. Values: `"each"`, `"across"`.

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.allocation variant 2

anyOf variant 2.

- Value shape: null. How the effect is applied across the matched items or charges. each applies the effect to every matched item independently: a fixed amount_off is charged per item (10 USD off 3 items discounts 30 USD, each capped at the item price), and a percent_off is taken from each item. across applies the effect once to the matched set as a whole: a fixed amount_off is the whole amount one time (10 USD off the group total, not prorated per item), and a percent_off is taken from the combined subtotal. For percent_off the two produce the same total and differ only in how the discount is attributed to individual line items; for amount_off they differ by the number of matched items, so set it deliberately. Defaults to each for line_item and service_charge promotions and across for order promotions. max_discounted_quantity requires each. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.calculation_basis

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.calculation_basis variant 1

anyOf variant 1: What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used by service_charge promotions; sending it there returns `400 INVALID_REQUEST`..

- Value shape: string. What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used by service_charge promotions; sending it there returns `400 INVALID_REQUEST`. Values: `"subtotal_pre_tax"`, `"subtotal_post_tax"`.

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.calculation_basis variant 2

anyOf variant 2.

- Value shape: null. What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used by service_charge promotions; sending it there returns `400 INVALID_REQUEST`. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.discounted_item_rules

Which line items receive the discount. Required for service_charge promotions, and for line_item promotions whose eligibility_rules include any non-line-item condition (for example order.subtotal or a customer condition). It is optional only when eligibility_rules consist entirely of line_item.* conditions (plus matched_items.subtotal), in which case the matched items are used as the target. Omitting it otherwise returns `400 INVALID_REQUEST` with `param` naming this field.

Field definitions: [shared fields](LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules).

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.discounted_item_rules variant 1

anyOf PromotionRuleGroupPreviousAttributes; anyOf variant 1.

- Optional: `all`.
- Undeclared: `any`.

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.discounted_item_rules variant 2

anyOf PromotionRuleGroupPreviousAttributes; anyOf variant 2.

- Optional: `any`.
- Undeclared: `all`.

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.discounted_item_rules variant 3

anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Which line items receive the discount. Required for service_charge promotions, and for line_item promotions whose eligibility_rules include any non-line-item condition (for example order.subtotal or a customer condition). It is optional only when eligibility_rules consist entirely of line_item.* conditions (plus matched_items.subtotal), in which case the matched items are used as the target. Omitting it otherwise returns `400 INVALID_REQUEST` with `param` naming this field. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.discounted_item_rules variant 1.all

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all).

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.discounted_item_rules variant 2.any

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 3.any](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all-variant-1-fields-1-variant-3any).

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.max_discounted_quantity

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.max_discounted_quantity variant 1

anyOf variant 1: Maximum number of matched units that receive the discount. Only valid when type is percent_off, and requires allocation each. Sending it with amount_off or buy_x_get_y returns `400 INVALID_REQUEST` naming this field. Whole-number quantity; fractional quantities are not supported. Flint discounts the first matched units in line-item order (the order items were added), not the cheapest..

- Value shape: integer. Maximum number of matched units that receive the discount. Only valid when type is percent_off, and requires allocation each. Sending it with amount_off or buy_x_get_y returns `400 INVALID_REQUEST` naming this field. Whole-number quantity; fractional quantities are not supported. Flint discounts the first matched units in line-item order (the order items were added), not the cheapest. Maximum number of matched units that receive the discount. Only valid when type is percent_off, and requires allocation each. Sending it with amount_off or buy_x_get_y returns `400 INVALID_REQUEST` naming this field. Whole-number quantity; fractional quantities are not supported. Flint discounts the first matched units in line-item order (the order items were added), not the cheapest. Format: `int32`. minimum: `1`. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.max_discounted_quantity variant 2

anyOf variant 2.

- Value shape: null. Maximum number of matched units that receive the discount. Only valid when type is percent_off, and requires allocation each. Sending it with amount_off or buy_x_get_y returns `400 INVALID_REQUEST` naming this field. Whole-number quantity; fractional quantities are not supported. Flint discounts the first matched units in line-item order (the order items were added), not the cheapest. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.percent_off

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.percent_off variant 1

anyOf variant 1: Percentage to discount, from 1 to 100..

- Value shape: number. Percentage to discount, from 1 to 100. Percentage to discount, from 1 to 100. minimum: `1`. maximum: `100`. multipleOf: `0.0001`. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.percent_off variant 2

anyOf variant 2.

- Value shape: null. Percentage to discount, from 1 to 100. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.type

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.type variant 1

anyOf variant 1: Selects the percent_off discount effect and its allowed fields..

- Value shape: string. Selects the percent_off discount effect and its allowed fields. Values: `"percent_off"`.

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.type variant 2

anyOf variant 2.

- Value shape: null. Selects the percent_off discount effect and its allowed fields. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 2.allocation

Declared alternatives: [LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.allocation](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-1allocation).

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 2.calculation_basis

Declared alternatives: [LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.calculation_basis](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-1calculation_basis).

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 2.currency_options

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 2.currency_options variant 1

anyOf variant 1.

- Value shape: Map of [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes). Alternative positive fixed discounts, keyed by currency code. Each Money currency must match its key. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 2.currency_options variant 2

anyOf variant 2.

- Value shape: null. Alternative positive fixed discounts, keyed by currency code. Each Money currency must match its key. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 2.discounted_item_rules

Declared alternatives: [LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.discounted_item_rules](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-1discounted_item_rules).

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 2.type

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 2.type variant 1

anyOf variant 1: Selects the amount_off discount effect and its allowed fields..

- Value shape: string. Selects the amount_off discount effect and its allowed fields. Values: `"amount_off"`.

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 2.type variant 2

anyOf variant 2.

- Value shape: null. Selects the amount_off discount effect and its allowed fields. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.allocation

Declared alternatives: [LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.allocation](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-1allocation).

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.buy_min_quantity

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.buy_min_quantity variant 1

anyOf variant 1: Number of qualifying units needed for one application of a buy_x_get_y promotion. Whole-number quantity; fractional quantities are not supported..

- Value shape: integer. Number of qualifying units needed for one application of a buy_x_get_y promotion. Whole-number quantity; fractional quantities are not supported. Number of qualifying units needed for one application of a buy_x_get_y promotion. Whole-number quantity; fractional quantities are not supported. Format: `int32`. minimum: `1`. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.buy_min_quantity variant 2

anyOf variant 2.

- Value shape: null. Number of qualifying units needed for one application of a buy_x_get_y promotion. Whole-number quantity; fractional quantities are not supported. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.calculation_basis

Declared alternatives: [LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.calculation_basis](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-1calculation_basis).

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.discounted_item_rules

Declared alternatives: [LoyaltyRewardDiscountPreviousAttributes.application_method variant 1.discounted_item_rules](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesapplication_method-variant-1discounted_item_rules).

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.get_percent_off

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.get_percent_off variant 1

anyOf variant 1: Percentage to discount from reward items, from 1 to 100. Use 100 to make the reward items free..

- Value shape: number. Percentage to discount from reward items, from 1 to 100. Use 100 to make the reward items free. Percentage to discount from reward items, from 1 to 100. Use 100 to make the reward items free. minimum: `1`. maximum: `100`. multipleOf: `0.0001`. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.get_percent_off variant 2

anyOf variant 2.

- Value shape: null. Percentage to discount from reward items, from 1 to 100. Use 100 to make the reward items free. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.get_quantity

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.get_quantity variant 1

anyOf variant 1: Maximum number of reward units discounted per application of a buy_x_get_y promotion. Whole-number quantity; fractional quantities are not supported..

- Value shape: integer. Maximum number of reward units discounted per application of a buy_x_get_y promotion. Whole-number quantity; fractional quantities are not supported. Maximum number of reward units discounted per application of a buy_x_get_y promotion. Whole-number quantity; fractional quantities are not supported. Format: `int32`. minimum: `1`. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.get_quantity variant 2

anyOf variant 2.

- Value shape: null. Maximum number of reward units discounted per application of a buy_x_get_y promotion. Whole-number quantity; fractional quantities are not supported. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.max_applications_per_order

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.max_applications_per_order variant 1

anyOf variant 1: Maximum number of times the buy_x_get_y promotion can apply to one order. Omit for no limit beyond the qualifying and reward quantities..

- Value shape: integer. Maximum number of times the buy_x_get_y promotion can apply to one order. Omit for no limit beyond the qualifying and reward quantities. Maximum number of times the buy_x_get_y promotion can apply to one order. Omit for no limit beyond the qualifying and reward quantities. Format: `int32`. minimum: `1`. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.max_applications_per_order variant 2

anyOf variant 2.

- Value shape: null. Maximum number of times the buy_x_get_y promotion can apply to one order. Omit for no limit beyond the qualifying and reward quantities. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.qualifying_item_rules

Rules that identify the items counted toward buy_min_quantity for a buy_x_get_y promotion.

Field definitions: [shared fields](LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules).

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.qualifying_item_rules variant 1

anyOf PromotionRuleGroupPreviousAttributes; anyOf variant 1.

- Optional: `all`.
- Undeclared: `any`.

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.qualifying_item_rules variant 2

anyOf PromotionRuleGroupPreviousAttributes; anyOf variant 2.

- Optional: `any`.
- Undeclared: `all`.

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.qualifying_item_rules variant 3

anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Rules that identify the items counted toward buy_min_quantity for a buy_x_get_y promotion. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.qualifying_item_rules variant 1.all

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all).

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.qualifying_item_rules variant 2.any

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 3.any](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all-variant-1-fields-1-variant-3any).

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.reward_selection

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.reward_selection variant 1

anyOf variant 1: Which matching reward items receive the discount: the cheapest, the highest priced, or those added first to the order. Defaults to cheapest..

- Value shape: string. Which matching reward items receive the discount: the cheapest, the highest priced, or those added first to the order. Defaults to cheapest. Which matching reward items receive the discount: the cheapest, the highest priced, or those added first to the order. Defaults to cheapest. Default: `"cheapest"`. Values: `"cheapest"`, `"highest_price"`, `"first_added"`.

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.reward_selection variant 2

anyOf variant 2.

- Value shape: null. Which matching reward items receive the discount: the cheapest, the highest priced, or those added first to the order. Defaults to cheapest. 

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.type

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.type variant 1

anyOf variant 1: Selects the buy_x_get_y discount effect and its allowed fields..

- Value shape: string. Selects the buy_x_get_y discount effect and its allowed fields. Values: `"buy_x_get_y"`.

### LoyaltyRewardDiscountPreviousAttributes.application_method variant 3.type variant 2

anyOf variant 2.

- Value shape: null. Selects the buy_x_get_y discount effect and its allowed fields. 

### LoyaltyRewardDiscountPreviousAttributes.discount_class

### LoyaltyRewardDiscountPreviousAttributes.discount_class variant 1

anyOf variant 1: Whether the deal discounts the order, line items, or service charges..

- Value shape: string. Whether the deal discounts the order, line items, or service charges. Values: `"order"`, `"line_item"`, `"service_charge"`.

### LoyaltyRewardDiscountPreviousAttributes.discount_class variant 2

anyOf variant 2.

- Value shape: null. Whether the deal discounts the order, line items, or service charges. 

### LoyaltyRewardDiscountPreviousAttributes.eligibility_rules

Conditions for applying the deal. Null when there are no additional conditions.

Field definitions: [shared fields](LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules).

### LoyaltyRewardDiscountPreviousAttributes.eligibility_rules variant 1

anyOf variant 1: Conditions for applying the deal. Null when there are no additional conditions.; anyOf PromotionRuleGroupPreviousAttributes; anyOf variant 1.

- Optional: `all`.
- Undeclared: `any`.

### LoyaltyRewardDiscountPreviousAttributes.eligibility_rules variant 2

anyOf variant 1: Conditions for applying the deal. Null when there are no additional conditions.; anyOf PromotionRuleGroupPreviousAttributes; anyOf variant 2.

- Optional: `any`.
- Undeclared: `all`.

### LoyaltyRewardDiscountPreviousAttributes.eligibility_rules variant 3, 4

anyOf variant 1: Conditions for applying the deal. Null when there are no additional conditions.; anyOf variant 2; anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Conditions for applying the deal. Null when there are no additional conditions. 

### LoyaltyRewardDiscountPreviousAttributes.eligibility_rules variant 1.all

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all).

### LoyaltyRewardDiscountPreviousAttributes.eligibility_rules variant 2.any

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules variant 1.[] fields 1 variant 1.eligibility_rules variant 1.all variant 1.[] fields 1 variant 3.any](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules-variant-1-fields-1-variant-1eligibility_rules-variant-1all-variant-1-fields-1-variant-3any).

