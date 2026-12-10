[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyReward

A discount available in a program's catalog at a fixed points cost.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `created_at` | Required | string | When the resource was created. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `description` | Required | string or null | Description shown to buyers. Null when no description is set. minLength: `1`. maxLength: `500`. |
| `discount` | Required | [LoyaltyRewardDiscount](../models/LoyaltyRewardDiscount.md#loyaltyrewarddiscount) | The deal. An order keeps a copy when it applies this reward. The discount buyers receive when they redeem a reward. |
| `loyalty_program_id` | Required | string | The program's Flint ID. pattern: `^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyp_01KEZF7C0083JRQXG1X4BTTXX3"`. |
| `loyalty_reward_id` | Required | string | The reward's Flint ID. pattern: `^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyr_01KEZF7C00GZKT1QDMQAHRE08N"`. |
| `metadata` | Required | [MetadataMap](../models/MetadataMap.md#metadatamap) | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. Map values: maxLength: `4096`. `metadata`: [field definitions](../models/CheckoutSession.md#checkoutsessionmetadata). |
| `name` | Required | string | Name shown in the catalog and on an order's discount line. minLength: `1`. maxLength: `255`. |
| `points_cost` | Required | integer | Number of points required for this reward. Format: `int64`. minimum: `1`. maximum: `10000000`. |
| `status` | Required | string | Whether the reward is active, paused, or archived. Values: `"active"`, `"inactive"`, `"archived"`. |
| `type` | Required | string | The reward's kind. Set on create. Values: `"discount"`. |
| `updated_at` | Required | string | When the resource last changed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `version` | Required | integer | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: `uint64`. minimum: `1`. |

### LoyaltyReward.metadata

Field definitions: [CheckoutSession.metadata](../models/CheckoutSession.md#checkoutsessionmetadata).

