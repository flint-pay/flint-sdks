[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyRewardArchivedMerchantEventDataPreviousAttributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `created_at` | Optional | string or null | When the resource was created. `created_at`: [declared alternatives](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributescreated_at). |
| `description` | Optional | string or null | Description shown to buyers. Null when no description is set. `description`: [declared alternatives](../models/LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.md#loyaltyrewardarchivedmerchanteventdatapreviousattributesdescription). |
| `discount` | Optional | [LoyaltyRewardDiscountPreviousAttributes](../models/LoyaltyRewardDiscountPreviousAttributes.md#loyaltyrewarddiscountpreviousattributes) or null | The deal. An order keeps a copy when it applies this reward. |
| `loyalty_program_id` | Optional | string or null | The program's Flint ID. `loyalty_program_id`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesloyalty_program_id). |
| `loyalty_reward_id` | Optional | string or null | The reward's Flint ID. `loyalty_reward_id`: [declared alternatives](../models/LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.md#loyaltyrewardarchivedmerchanteventdatapreviousattributesloyalty_reward_id). |
| `metadata` | Optional | Map of string or null | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. `metadata`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesmetadata). |
| `name` | Optional | string or null | Name shown in the catalog and on an order's discount line. `name`: [declared alternatives](../models/LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.md#loyaltyrewardarchivedmerchanteventdatapreviousattributesname). |
| `points_cost` | Optional | integer or null | Number of points required for this reward. `points_cost`: [declared alternatives](../models/LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.md#loyaltyrewardarchivedmerchanteventdatapreviousattributespoints_cost). |
| `status` | Optional | string or null | Whether the reward is active, paused, or archived. Values: `"active"`, `"inactive"`, `"archived"`. `status`: [declared alternatives](../models/LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.md#loyaltyrewardarchivedmerchanteventdatapreviousattributesstatus). |
| `type` | Optional | string or null | The reward's kind. Set on create. Values: `"discount"`. `type`: [declared alternatives](../models/LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.md#loyaltyrewardarchivedmerchanteventdatapreviousattributestype). |
| `updated_at` | Optional | string or null | When the resource last changed. `updated_at`: [declared alternatives](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesupdated_at). |
| `version` | Optional | integer or null | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. `version`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1version). |

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.created_at

Declared alternatives: [LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.created_at](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributescreated_at).

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.description

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.description variant 1

anyOf variant 1: Description shown to buyers. Null when no description is set..

- Value shape: string. Description shown to buyers. Null when no description is set. Description shown to buyers. Null when no description is set. minLength: `1`. maxLength: `500`. 

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.description variant 2

anyOf variant 2.

- Value shape: null. Description shown to buyers. Null when no description is set. 

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.loyalty_program_id

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.loyalty_program_id](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesloyalty_program_id).

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.loyalty_reward_id

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.loyalty_reward_id variant 1

anyOf variant 1: The reward's Flint ID..

- Value shape: string. The reward's Flint ID. The reward's Flint ID. pattern: `^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. 

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.loyalty_reward_id variant 2

anyOf variant 2.

- Value shape: null. The reward's Flint ID. 

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.metadata

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.metadata](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesmetadata).

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.name

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.name variant 1

anyOf variant 1: Name shown in the catalog and on an order's discount line..

- Value shape: string. Name shown in the catalog and on an order's discount line. Name shown in the catalog and on an order's discount line. minLength: `1`. maxLength: `255`. 

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.name variant 2

anyOf variant 2.

- Value shape: null. Name shown in the catalog and on an order's discount line. 

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.points_cost

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.points_cost variant 1

anyOf variant 1: Number of points required for this reward..

- Value shape: integer. Number of points required for this reward. Number of points required for this reward. Format: `int64`. minimum: `1`. maximum: `10000000`. 

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.points_cost variant 2

anyOf variant 2.

- Value shape: null. Number of points required for this reward. 

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.status

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.status variant 1

anyOf variant 1: Whether the reward is active, paused, or archived..

- Value shape: string. Whether the reward is active, paused, or archived. Values: `"active"`, `"inactive"`, `"archived"`.

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.status variant 2

anyOf variant 2.

- Value shape: null. Whether the reward is active, paused, or archived. 

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.type

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.type variant 1

anyOf variant 1: The reward's kind. Set on create..

- Value shape: string. The reward's kind. Set on create. Values: `"discount"`.

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.type variant 2

anyOf variant 2.

- Value shape: null. The reward's kind. Set on create. 

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.updated_at

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.updated_at](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesupdated_at).

### LoyaltyRewardArchivedMerchantEventDataPreviousAttributes.version

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.version](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1version).

