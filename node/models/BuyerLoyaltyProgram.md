[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BuyerLoyaltyProgram

The merchant environment's rules and settings for earning and redeeming points.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `created_at` | Required | string | When the resource was created. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `earning_rules` | Required | Array of [BuyerLoyaltyEarningRule](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule) | Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. maxItems: `20`. |
| `loyalty_program_id` | Required | string | The program's Flint ID. pattern: `^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyp_01KEZF7C0083JRQXG1X4BTTXX3"`. |
| `name` | Required | string | Name of the program shown to buyers. minLength: `1`. maxLength: `255`. |
| `points_name` | Required | [LoyaltyPointsName](../models/LoyaltyPointsName.md#loyaltypointsname) | The singular and plural names of the program's points. The singular and plural names buyers see for program points. `points_name`: [field definitions](../models/BuyerLoyaltyProgram.md#buyerloyaltyprogrampoints_name). |
| `status` | Required | string | Whether the program is active or paused. Paused programs have status inactive. Values: `"active"`, `"inactive"`. |
| `updated_at` | Required | string | When the resource last changed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |

### BuyerLoyaltyProgram.points_name

The singular and plural names of the program's points. The singular and plural names buyers see for program points.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `plural` | Required | string | What multiple points are called. minLength: `1`. maxLength: `32`. |
| `singular` | Required | string | What one point is called. minLength: `1`. maxLength: `32`. |

