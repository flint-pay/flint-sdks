[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyRewardPreviewInput

The customer's points and the availability of each active reward for the order.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_points` | Required | integer | Points the customer can spend now. Format: `int64`. |
| `estimated_points` | Required | integer | Points this customer would earn from the order if paid now, excluding any enrollment bonus. Format: `int64`. |
| `loyalty_account_id` | Required | string or null | The customer's loyalty account. Null when the customer has no account. pattern: `^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lya_01KEZF7C00RBTT7GJAWBT2GDH2"`. |
| `points_name` | Required | [LoyaltyPointsNameInput](../models/LoyaltyPointsNameInput.md#loyaltypointsnameinput) or null | The program's singular and plural points names. Null when there is no current program. |
| `rewards` | Required | Array of [LoyaltyRewardPreviewEntryInput](../models/LoyaltyRewardPreviewEntryInput.md#loyaltyrewardpreviewentryinput) | Active rewards evaluated against the order. |

