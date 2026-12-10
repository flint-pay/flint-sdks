[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyEnrollmentEarningRulePreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `loyalty_earning_rule_id` | Optional | string or null | The owned rule ID. Omit on update to add a new rule. `loyalty_earning_rule_id`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinputloyalty_earning_rule_id). |
| `name` | Optional | string or null | Name shown to buyers. Null when the rule has no name. `name`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinputname). |
| `points` | Optional | integer or null | Number of points earned each time this rule awards points. `points`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinputpoints). |
| `schedule` | Optional | [LoyaltyEarningSchedulePreviousAttributesInput](../models/LoyaltyEarningSchedulePreviousAttributesInput.md#loyaltyearningschedulepreviousattributesinput) or null | When the rule applies. Null when there is no schedule. |
| `type` | Optional | string or null | Selects how the rule earns points. Values: `"enrollment"`. `type`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinput-variant-4type). |

### LoyaltyEnrollmentEarningRulePreviousAttributesInput.loyalty_earning_rule_id

Declared alternatives: [LoyaltyEarningRulePreviousAttributesInput.loyalty_earning_rule_id](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinputloyalty_earning_rule_id).

### LoyaltyEnrollmentEarningRulePreviousAttributesInput.name

Declared alternatives: [LoyaltyEarningRulePreviousAttributesInput.name](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinputname).

### LoyaltyEnrollmentEarningRulePreviousAttributesInput.points

Declared alternatives: [LoyaltyEarningRulePreviousAttributesInput.points](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinputpoints).

### LoyaltyEnrollmentEarningRulePreviousAttributesInput.type

Declared alternatives: [LoyaltyEarningRulePreviousAttributesInput variant 4.type](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinput-variant-4type).

