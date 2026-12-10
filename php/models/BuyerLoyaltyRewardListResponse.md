[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BuyerLoyaltyRewardListResponse

A page of `BuyerLoyaltyReward` objects.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | Array of [BuyerLoyaltyReward](../models/BuyerLoyaltyReward.md#buyerloyaltyreward) | Resource, collection, or operation result returned by this request. `data[]`: [field definitions](../models/BuyerLoyaltyRewardListResponse.md#buyerloyaltyrewardlistresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. `meta`: [field definitions](../models/DisputeResponse.md#disputeresponsemeta). |
| `next_page_token` | Optional | string | Opaque token to send as `page_token` to retrieve the next page. Omitted when there is no next page. |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. |

### BuyerLoyaltyRewardListResponse.data[]

A discount available in a program's catalog at a fixed points cost.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `created_at` | Required | string | When the resource was created. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `description` | Required | string or null | Description shown to buyers. Null when no description is set. minLength: `1`. maxLength: `500`. |
| `discount` | Required | [LoyaltyRewardDiscount](../models/LoyaltyRewardDiscount.md#loyaltyrewarddiscount) | The deal. An order keeps a copy when it applies this reward. The discount buyers receive when they redeem a reward. |
| `loyalty_program_id` | Required | string | The program's Flint ID. pattern: `^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyp_01KEZF7C0083JRQXG1X4BTTXX3"`. |
| `loyalty_reward_id` | Required | string | The reward's Flint ID. pattern: `^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyr_01KEZF7C00GZKT1QDMQAHRE08N"`. |
| `name` | Required | string | Name shown in the catalog and on an order's discount line. minLength: `1`. maxLength: `255`. |
| `points_cost` | Required | integer | Number of points required for this reward. Format: `int64`. minimum: `1`. maximum: `10000000`. |
| `status` | Required | string | Whether the reward is active, paused, or archived. Values: `"active"`, `"inactive"`, `"archived"`. |
| `type` | Required | string | The reward's kind. Set on create. Values: `"discount"`. |
| `updated_at` | Required | string | When the resource last changed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `version` | Required | integer | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: `uint64`. minimum: `1`. |

### BuyerLoyaltyRewardListResponse.meta

Field definitions: [DisputeResponse.meta](../models/DisputeResponse.md#disputeresponsemeta).

