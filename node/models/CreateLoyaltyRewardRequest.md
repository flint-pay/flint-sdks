[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateLoyaltyRewardRequest

The request body for: Create a loyalty reward.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `description` | Optional | string or null | Description shown to buyers. minLength: `1`. maxLength: `500`. |
| `discount` | Required | [LoyaltyRewardDiscountRequest](../models/LoyaltyRewardDiscountRequest.md#loyaltyrewarddiscountrequest) | Replaced as a whole: send every field you want to keep. If you omit discount_class, the new deal uses order. Omitted or null eligibility_rules leaves the deal open to all qualifying items or orders. |
| `loyalty_program_id` | Required | string | The program's Flint ID. minLength: `1`. pattern: `^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyp_01KEZF7C0083JRQXG1X4BTTXX3"`. |
| `metadata` | Optional | [MetadataMap](../models/MetadataMap.md#metadatamap) | Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. Caller-owned key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs. Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys starting with flint_ are reserved for Flint. maxProperties: `50`. Map values: minLength: `1`. maxLength: `4096`. `metadata`: [field definitions](../models/CreateBundleRequest.md#createbundlerequestmetadata). |
| `name` | Required | string | Name shown in the catalog and on an order's discount line. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `255`. |
| `points_cost` | Required | integer | Number of points required for this reward. Format: `int64`. minimum: `1`. maximum: `10000000`. |
| `status` | Optional | string | Set active to offer the reward or inactive to pause it. Default: `"active"`. Values: `"active"`, `"inactive"`. |
| `type` | Required | string | The reward's kind. Set on create. Values: `"discount"`. |

### CreateLoyaltyRewardRequest.metadata

Field definitions: [CreateBundleRequest.metadata](../models/CreateBundleRequest.md#createbundlerequestmetadata).

