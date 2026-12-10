[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyRewardPreviewResponse

A response containing `LoyaltyRewardPreview` data.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | [LoyaltyRewardPreview](../models/LoyaltyRewardPreview.md#loyaltyrewardpreview) | Resource, collection, or operation result returned by this request. The customer's points and the availability of each active reward for the order. `data`: [field definitions](../models/LoyaltyRewardPreviewResponse.md#loyaltyrewardpreviewresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. `meta`: [field definitions](../models/DisputeResponse.md#disputeresponsemeta). |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. |

### LoyaltyRewardPreviewResponse.data

Resource, collection, or operation result returned by this request. The customer's points and the availability of each active reward for the order.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_points` | Required | integer | Points the customer can spend now. Format: `int64`. |
| `estimated_points` | Required | integer | Points this customer would earn from the order if paid now, excluding any enrollment bonus. Format: `int64`. |
| `loyalty_account_id` | Required | string or null | The customer's loyalty account. Null when the customer has no account. pattern: `^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lya_01KEZF7C00RBTT7GJAWBT2GDH2"`. |
| `points_name` | Required | [LoyaltyPointsName](../models/LoyaltyPointsName.md#loyaltypointsname) or null | The program's singular and plural points names. Null when there is no current program. |
| `rewards` | Required | Array of [LoyaltyRewardPreviewEntry](../models/LoyaltyRewardPreviewEntry.md#loyaltyrewardpreviewentry) | Active rewards evaluated against the order. `rewards[]`: [field definitions](../models/LoyaltyRewardPreviewResponse.md#loyaltyrewardpreviewresponsedatarewards). |

### LoyaltyRewardPreviewResponse.data.rewards[]

The result for one active reward.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `can_apply` | Required | boolean | Whether the customer can apply the reward now. |
| `decline_reason` | Required | string or null | Why the reward cannot be applied. Null when it can be applied. Values: `"insufficient_points"`, `"not_eligible"`, `"already_applied"`, `"reward_limit_reached"`, `"not_offered"`, `"not_enrolled"`, `null`. |
| `description` | Required | string or null | Catalog description. Null when the merchant has not provided one. |
| `discount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) or null | The discount this reward would apply. Null when the reward cannot be applied. |
| `loyalty_reward_id` | Required | string | The reward being evaluated. pattern: `^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyr_01KEZF7C00GZKT1QDMQAHRE08N"`. |
| `name` | Required | string | The reward name shown to the customer. |
| `points_cost` | Required | integer | Points the reward costs. Format: `int64`. |

### LoyaltyRewardPreviewResponse.meta

Field definitions: [DisputeResponse.meta](../models/DisputeResponse.md#disputeresponsemeta).

