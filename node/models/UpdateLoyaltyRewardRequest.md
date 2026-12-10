[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## UpdateLoyaltyRewardRequest

The request body for: Update a loyalty reward. minProperties: `1`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `description` | Optional | string or null | Description shown to buyers. Send null to clear it. minLength: `1`. maxLength: `500`. |
| `discount` | Optional | [LoyaltyRewardDiscountRequest](../models/LoyaltyRewardDiscountRequest.md#loyaltyrewarddiscountrequest) | Replaced as a whole: send every field you want to keep. If you omit discount_class, the new deal uses order. Omitted or null eligibility_rules leaves the deal open to all qualifying items or orders. |
| `expected_version` | Optional | integer | Version last read by the caller. Required when you send discount. Format: `uint64`. minimum: `1`. |
| `metadata` | Optional | [MetadataPatchRequest](../models/MetadataPatchRequest.md#metadatapatchrequest) or null | Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. |
| `name` | Optional | string | Name shown in the catalog and on an order's discount line. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `255`. |
| `points_cost` | Optional | integer | Number of points required for this reward. Format: `int64`. minimum: `1`. maximum: `10000000`. |
| `status` | Optional | string | Set active to offer the reward or inactive to pause it. Values: `"active"`, `"inactive"`. |

