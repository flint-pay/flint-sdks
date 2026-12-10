[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateLoyaltyProgramRequest

The request body for: Create a loyalty program.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `automatic_enrollment_enabled` | Optional | boolean | Automatically enrolls an eligible customer on their first paid order. Default: `true`. |
| `earning_enabled` | Optional | boolean | Controls new order earning decisions. Existing earned points can still be taken back after refunds. Default: `true`. |
| `earning_rules` | Optional | Array of [LoyaltyEarningRuleCreateRequest](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest) | Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. Omit to start with an empty collection. maxItems: `20`. |
| `metadata` | Optional | [MetadataMap](../models/MetadataMap.md#metadatamap) | Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. Caller-owned key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs. Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys starting with flint_ are reserved for Flint. maxProperties: `50`. Map values: minLength: `1`. maxLength: `4096`. `metadata`: [field definitions](../models/CreateBundleRequest.md#createbundlerequestmetadata). |
| `name` | Required | string | Name of the program shown to buyers. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `255`. |
| `points_name` | Optional | [LoyaltyPointsName](../models/LoyaltyPointsName.md#loyaltypointsname) | Send the singular and plural names buyers will see. Default: `{"plural":"points","singular":"point"}`. The two names buyers will see for one point and for multiple points. `points_name`: [field definitions](../models/CreateLoyaltyProgramRequest.md#createloyaltyprogramrequestpoints_name). |
| `redemption_enabled` | Optional | boolean | Allows new reward applications while the program is active. Default: `true`. |
| `status` | Optional | string | Set active to make the program available or inactive to pause it. Default: `"active"`. Values: `"active"`, `"inactive"`. |

### CreateLoyaltyProgramRequest.metadata

Field definitions: [CreateBundleRequest.metadata](../models/CreateBundleRequest.md#createbundlerequestmetadata).

### CreateLoyaltyProgramRequest.points_name

Send the singular and plural names buyers will see. Default: `{"plural":"points","singular":"point"}`. The two names buyers will see for one point and for multiple points.

Field definitions: [shared fields](LoyaltyPointsNameRequestInput.md#loyaltypointsnamerequestinput).

