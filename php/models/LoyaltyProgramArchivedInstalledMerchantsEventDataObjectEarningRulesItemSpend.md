[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyProgramArchivedInstalledMerchantsEventDataObjectEarningRulesItemSpend

An earning rule whose type determines what earns points.

The `spend` variant of `LoyaltyEarningRule`.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Required | Alternative shapes (see declared variants) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. `eligibility_rules`: [declared alternatives](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules). |
| `item_rules` | Required | Alternative shapes (see declared variants) or null | Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions. `item_rules`: [declared alternatives](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1item_rules). |
| `loyalty_earning_rule_id` | Required | string | The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. |
| `name` | Required | string or null | Name shown to buyers. Null when the rule has no name. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Required | [LoyaltyEarningSchedule](../models/LoyaltyEarningSchedule.md#loyaltyearningschedule) or null | When the rule applies. Null when there is no schedule. |
| `spend_money` | Required | [LoyaltyProgramArchivedInstalledMerchantsEventDataObjectEarningRulesItemSpendSpendMoney](../models/LoyaltyProgramArchivedInstalledMerchantsEventDataObjectEarningRulesItemSpendSpendMoney.md#loyaltyprogramarchivedinstalledmerchantseventdataobjectearningrulesitemspendspendmoney) | Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. |
| `type` | Required | string | Selects how the rule earns points. Values: `"spend"`. |

### LoyaltyProgramArchivedInstalledMerchantsEventDataObjectEarningRulesItemSpend.eligibility_rules

Declared alternatives: [LoyaltyProgramResponse.data.earning_rules[] variant 1.eligibility_rules](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1eligibility_rules).

### LoyaltyProgramArchivedInstalledMerchantsEventDataObjectEarningRulesItemSpend.item_rules

Declared alternatives: [LoyaltyProgramResponse.data.earning_rules[] variant 1.item_rules](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1item_rules).

