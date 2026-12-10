[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyRewardPreview

The customer's points and the availability of each active reward for the order.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_points` | Required | integer | Points the customer can spend now. Format: `int64`. |
| `estimated_points` | Required | integer | Points this customer would earn from the order if paid now, excluding any enrollment bonus. Format: `int64`. |
| `loyalty_account_id` | Required | string or null | The customer's loyalty account. Null when the customer has no account. pattern: `^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. |
| `points_name` | Required | [LoyaltyPointsName](../models/LoyaltyPointsName.md#loyaltypointsname) or null | The program's singular and plural points names. Null when there is no current program. |
| `rewards` | Required | Array of [LoyaltyRewardPreviewEntry](../models/LoyaltyRewardPreviewEntry.md#loyaltyrewardpreviewentry) | Active rewards evaluated against the order. `rewards[]`: [field definitions](../models/LoyaltyRewardPreviewResponse.md#loyaltyrewardpreviewresponsedatarewards). |

### LoyaltyRewardPreview.rewards[]

Field definitions: [LoyaltyRewardPreviewResponse.data.rewards[]](../models/LoyaltyRewardPreviewResponse.md#loyaltyrewardpreviewresponsedatarewards).

