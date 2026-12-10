[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderLoyalty

Loyalty points earned or estimated for this order. Example: `{"can_apply_reward":true,"earned_points":null,"estimated_points":42,"loyalty_program_id":"lyp_01KEZF7C0083JRQXG1X4BTTXX3","points_name":{"plural":"beans","singular":"bean"}}`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `can_apply_reward` | Required | boolean | Whether the order can accept a reward and the program has an active reward available. Independent of any customer's balance. |
| `earned_points` | Required | integer or null | Net points earned after refunds and funding changes. The recorded value is frozen once the loyalty account or program is archived. Points post asynchronously, usually seconds after the order is paid in full. Zero when the order did not earn. Null when the earning decision has yet to be recorded, including for a paid order with no customer yet. Format: `int64`. |
| `estimated_points` | Required | integer or null | Estimated points from the order if paid now, excluding any enrollment bonus. The final amount can differ. Zero when the program is not earning or the customer would not earn. For an order with no customer and automatic enrollment enabled, the estimate assumes the buyer becomes a customer. A returning guest earns only after confirming their email. Null when the order is paid or closed. Format: `int64`. |
| `loyalty_program_id` | Required | string | The program evaluating this order or the program that made its earning decision. Example: `"lyp_01KEZF7C0083JRQXG1X4BTTXX3"`. |
| `points_name` | Required | [LoyaltyPointsName](../models/LoyaltyPointsName.md#loyaltypointsname) | The singular and plural names of the program's points. The singular and plural names buyers see for program points. `points_name`: [field definitions](../models/BuyerLoyaltyProgram.md#buyerloyaltyprogrampoints_name). |

### OrderLoyalty.points_name

Field definitions: [BuyerLoyaltyProgram.points_name](../models/BuyerLoyaltyProgram.md#buyerloyaltyprogrampoints_name).

