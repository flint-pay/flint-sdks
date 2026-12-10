[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyRewardDiscountPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `application_method` | Optional | [LoyaltyRewardApplicationMethodPreviousAttributes](../models/LoyaltyRewardApplicationMethodPreviousAttributes.md#loyaltyrewardapplicationmethodpreviousattributes) or null | How the discount is calculated. |
| `discount_class` | Optional | string or null | Whether the deal discounts the order, line items, or service charges. Values: `"order"`, `"line_item"`, `"service_charge"`. `discount_class`: [declared alternatives](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributesdiscount_class). |
| `eligibility_rules` | Optional | ([PromotionRuleGroupPreviousAttributes](../models/PromotionRuleGroupPreviousAttributes.md#promotionrulegrouppreviousattributes) or null) or null | Conditions for applying the deal. Null when there are no additional conditions. |

### LoyaltyRewardDiscountPreviousAttributes.discount_class

### LoyaltyRewardDiscountPreviousAttributes.discount_class variant 1

anyOf variant 1: Whether the deal discounts the order, line items, or service charges..

- Value shape: string. Whether the deal discounts the order, line items, or service charges. Values: `"order"`, `"line_item"`, `"service_charge"`.

### LoyaltyRewardDiscountPreviousAttributes.discount_class variant 2

anyOf variant 2.

- Value shape: null. Whether the deal discounts the order, line items, or service charges. 

