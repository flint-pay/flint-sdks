[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyRewardPreview

The customer's points and the availability of each active reward for the order.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_points` | Required | integer | Points the customer can spend now. Format: `int64`. |
| `estimated_points` | Required | integer | Points this customer would earn from the order if paid now, excluding any enrollment bonus. Format: `int64`. |
| `loyalty_account_id` | Required | string or null | The customer's loyalty account. Null when the customer has no account. pattern: `^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lya_01KEZF7C00RBTT7GJAWBT2GDH2"`. |
| `points_name` | Required | [LoyaltyPointsName](../models/LoyaltyPointsName.md#loyaltypointsname) or null | The program's singular and plural points names. Null when there is no current program. `points_name`: [declared alternatives](../models/LoyaltyRewardPreview.md#loyaltyrewardpreviewpoints_name). |
| `rewards` | Required | Array of [LoyaltyRewardPreviewEntry](../models/LoyaltyRewardPreviewEntry.md#loyaltyrewardpreviewentry) | Active rewards evaluated against the order. |

### LoyaltyRewardPreview.points_name

The program's singular and plural points names. Null when there is no current program.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `plural` | Conditional | string | What multiple points are called. minLength: `1`. maxLength: `32`. |
| `singular` | Conditional | string | What one point is called. minLength: `1`. maxLength: `32`. |

### LoyaltyRewardPreview.points_name variant 1

anyOf LoyaltyPointsName: The singular and plural names buyers see for program points..

- Required: `plural`, `singular`.

### LoyaltyRewardPreview.points_name variant 2

anyOf variant 2.

- Undeclared: `plural`, `singular`.
- Value shape: null. The program's singular and plural points names. Null when there is no current program. 

