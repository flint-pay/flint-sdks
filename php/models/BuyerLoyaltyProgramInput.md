[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BuyerLoyaltyProgramInput

The merchant environment's rules and settings for earning and redeeming points.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `created_at` | Required | string | When the resource was created. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `earning_rules` | Required | Array of [BuyerLoyaltyEarningRuleInput](../models/BuyerLoyaltyEarningRuleInput.md#buyerloyaltyearningruleinput) | Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. maxItems: `20`. |
| `loyalty_program_id` | Required | string | The program's Flint ID. pattern: `^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyp_01KEZF7C0083JRQXG1X4BTTXX3"`. |
| `name` | Required | string | Name of the program shown to buyers. minLength: `1`. maxLength: `255`. |
| `points_name` | Required | [LoyaltyPointsNameInput](../models/LoyaltyPointsNameInput.md#loyaltypointsnameinput) | The singular and plural names of the program's points. The singular and plural names buyers see for program points. |
| `status` | Required | string | Whether the program is active or paused. Paused programs have status inactive. Values: `"active"`, `"inactive"`. |
| `updated_at` | Required | string | When the resource last changed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |

