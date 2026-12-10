[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## UpdateLoyaltyProgramRequest

The request body for: Update a loyalty program. minProperties: `1`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `automatic_enrollment_enabled` | Optional | boolean | Automatically enrolls an eligible customer on their first paid order. |
| `earning_enabled` | Optional | boolean | Controls new order earning decisions. Existing earned points can still be taken back after refunds. |
| `earning_rules` | Optional | Array of [LoyaltyEarningRuleUpdateRequest](../models/LoyaltyEarningRuleUpdateRequest.md#loyaltyearningruleupdaterequest) | Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. Replaces the whole collection. Each rule you send replaces that rule in full. Keep a rule's ID to update it, omit the ID to add a rule, and leave out a rule to remove it. Send an empty array to remove every rule. Sending earning_rules requires expected_version. maxItems: `20`. |
| `expected_version` | Optional | integer | Version last read by the caller. Required when you send earning_rules. Format: `uint64`. minimum: `1`. |
| `metadata` | Optional | [MetadataPatchRequest](../models/MetadataPatchRequest.md#metadatapatchrequest) or null | Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. |
| `name` | Optional | string | Name of the program shown to buyers. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `255`. |
| `points_name` | Optional | [LoyaltyPointsName](../models/LoyaltyPointsName.md#loyaltypointsname) | Replaced as a whole: send both the singular and plural names. The two names buyers will see for one point and for multiple points. `points_name`: [field definitions](../models/UpdateLoyaltyProgramRequest.md#updateloyaltyprogramrequestpoints_name). |
| `redemption_enabled` | Optional | boolean | Allows new reward applications while the program is active. |
| `status` | Optional | string | Set active to make the program available or inactive to pause it. Values: `"active"`, `"inactive"`. |

### UpdateLoyaltyProgramRequest.points_name

Replaced as a whole: send both the singular and plural names. The two names buyers will see for one point and for multiple points.

Field definitions: [shared fields](LoyaltyPointsNameRequestInput.md#loyaltypointsnamerequestinput).

