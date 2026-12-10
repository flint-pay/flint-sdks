[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyProgram

The merchant environment's rules and settings for earning and redeeming points.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `automatic_enrollment_enabled` | Required | boolean | Automatically enrolls an eligible customer on their first paid order. |
| `created_at` | Required | string | When the resource was created. Format: `date-time`. |
| `earning_enabled` | Required | boolean | Controls new order earning decisions. Existing earned points can still be taken back after refunds. |
| `earning_rules` | Required | Array of Alternative shapes (see declared variants) | Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. maxItems: `20`. `earning_rules[]`: [declared alternatives](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules). |
| `loyalty_program_id` | Required | string | The program's Flint ID. pattern: `^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. |
| `metadata` | Required | Map of string | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. Map values: maxLength: `4096`. `metadata`: [field definitions](../models/OrderResponse.md#orderresponsedatachargesmetadata). |
| `name` | Required | string | Name of the program shown to buyers. minLength: `1`. maxLength: `255`. |
| `points_name` | Required | [LoyaltyPointsName](../models/LoyaltyPointsName.md#loyaltypointsname) | The singular and plural names of the program's points. The singular and plural names buyers see for program points. |
| `redemption_enabled` | Required | boolean | Allows new reward applications while the program is active. |
| `status` | Required | string | Whether the program is active, paused, or archived. Values: `"active"`, `"inactive"`, `"archived"`. |
| `updated_at` | Required | string | When the resource last changed. Format: `date-time`. |
| `version` | Required | integer | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: `uint64`. minimum: `1`. |

### LoyaltyProgram.earning_rules[]

Declared alternatives: [LoyaltyProgramResponse.data.earning_rules[]](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules).

### LoyaltyProgram.metadata

Field definitions: [OrderResponse.data.charges[].metadata](../models/OrderResponse.md#orderresponsedatachargesmetadata).

