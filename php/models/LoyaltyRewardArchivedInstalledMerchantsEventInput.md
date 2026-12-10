[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyRewardArchivedInstalledMerchantsEventInput

The `loyalty_reward.archived` webhook payload for the `installed_merchants` event source.

Fields shared by partner webhook payloads.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. Example: `"2026-08-02"`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `data` | Required | object | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/LoyaltyRewardArchivedInstalledMerchantsEventInput.md#loyaltyrewardarchivedinstalledmerchantseventinputdata). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"installed_merchants"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"loyalty_reward.archived"`. |
| `partner_app_id` | Required | string | ID of the partner app that owns the receiving endpoint. Example: `"papp_01KEZF7C00Y8VMXYZ1GNPP3WHV"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `source` | Required | [PartnerWebhookEnvelopeSourceInput](../models/PartnerWebhookEnvelopeSourceInput.md#partnerwebhookenvelopesourceinput) and object | The merchant and partner app install this event concerns, with environment details for installed-merchant events. The merchant and partner app install the event concerns. Environment fields are present for installed-merchant events. `source`: [field definitions](../models/BalanceTransactionCreatedInstalledMerchantsEventInput.md#balancetransactioncreatedinstalledmerchantseventinputsource). |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. Example: `"whev_01KEZF7C00362MS3HV970TRZGS"`. |

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActorInput](../models/ReturnActorInput.md#returnactorinput) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. |
| `object` | Required | object | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. `object`: [field definitions](../models/LoyaltyRewardArchivedInstalledMerchantsEventInput.md#loyaltyrewardarchivedinstalledmerchantseventinputdataobject). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/LoyaltyRewardArchivedInstalledMerchantsEventInput.md#loyaltyrewardarchivedinstalledmerchantseventinputdataprevious_attributes). |

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.

Field definitions: [shared fields](LoyaltyRewardInput.md#loyaltyrewardinput).

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `created_at` | Optional | string or null | When the resource was created. `created_at`: [declared alternatives](../models/LoyaltyAccountArchivedInstalledMerchantsEventInput.md#loyaltyaccountarchivedinstalledmerchantseventinputdataprevious_attributescreated_at). |
| `description` | Optional | string or null | Description shown to buyers. Null when no description is set. `description`: [declared alternatives](../models/LoyaltyRewardArchivedInstalledMerchantsEventInput.md#loyaltyrewardarchivedinstalledmerchantseventinputdataprevious_attributesdescription). |
| `discount` | Optional | [LoyaltyRewardDiscountPreviousAttributesInput](../models/LoyaltyRewardDiscountPreviousAttributesInput.md#loyaltyrewarddiscountpreviousattributesinput) or null | The deal. An order keeps a copy when it applies this reward. |
| `loyalty_program_id` | Optional | string or null | The program's Flint ID. `loyalty_program_id`: [declared alternatives](../models/LoyaltyProgramArchivedInstalledMerchantsEventInput.md#loyaltyprogramarchivedinstalledmerchantseventinputdataprevious_attributesloyalty_program_id). |
| `loyalty_reward_id` | Optional | string or null | The reward's Flint ID. `loyalty_reward_id`: [declared alternatives](../models/LoyaltyRewardArchivedInstalledMerchantsEventInput.md#loyaltyrewardarchivedinstalledmerchantseventinputdataprevious_attributesloyalty_reward_id). |
| `metadata` | Optional | [MetadataMapPreviousAttributesInput](../models/MetadataMapPreviousAttributesInput.md#metadatamappreviousattributesinput) or null | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. |
| `name` | Optional | string or null | Name shown in the catalog and on an order's discount line. `name`: [declared alternatives](../models/LoyaltyRewardArchivedInstalledMerchantsEventInput.md#loyaltyrewardarchivedinstalledmerchantseventinputdataprevious_attributesname). |
| `points_cost` | Optional | integer or null | Number of points required for this reward. `points_cost`: [declared alternatives](../models/LoyaltyRewardArchivedInstalledMerchantsEventInput.md#loyaltyrewardarchivedinstalledmerchantseventinputdataprevious_attributespoints_cost). |
| `status` | Optional | string or null | Whether the reward is active, paused, or archived. Values: `"active"`, `"inactive"`, `"archived"`. `status`: [declared alternatives](../models/LoyaltyRewardArchivedInstalledMerchantsEventInput.md#loyaltyrewardarchivedinstalledmerchantseventinputdataprevious_attributesstatus). |
| `type` | Optional | string or null | The reward's kind. Set on create. Values: `"discount"`. `type`: [declared alternatives](../models/LoyaltyRewardArchivedInstalledMerchantsEventInput.md#loyaltyrewardarchivedinstalledmerchantseventinputdataprevious_attributestype). |
| `updated_at` | Optional | string or null | When the resource last changed. `updated_at`: [declared alternatives](../models/LoyaltyProgramArchivedInstalledMerchantsEventInput.md#loyaltyprogramarchivedinstalledmerchantseventinputdataprevious_attributesupdated_at). |
| `version` | Optional | integer or null | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. `version`: [declared alternatives](../models/BuyerExpandedPaymentIntentSummaryPreviousAttributesInput.md#buyerexpandedpaymentintentsummarypreviousattributesinputversion). |

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.created_at

Declared alternatives: [LoyaltyAccountArchivedInstalledMerchantsEventInput.data.previous_attributes.created_at](../models/LoyaltyAccountArchivedInstalledMerchantsEventInput.md#loyaltyaccountarchivedinstalledmerchantseventinputdataprevious_attributescreated_at).

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.description

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.description variant 1

anyOf variant 1: Description shown to buyers. Null when no description is set..

- Value shape: string. Description shown to buyers. Null when no description is set. Description shown to buyers. Null when no description is set. minLength: `1`. maxLength: `500`. 

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.description variant 2

anyOf variant 2.

- Value shape: null. Description shown to buyers. Null when no description is set. 

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.loyalty_program_id

Declared alternatives: [LoyaltyProgramArchivedInstalledMerchantsEventInput.data.previous_attributes.loyalty_program_id](../models/LoyaltyProgramArchivedInstalledMerchantsEventInput.md#loyaltyprogramarchivedinstalledmerchantseventinputdataprevious_attributesloyalty_program_id).

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.loyalty_reward_id

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.loyalty_reward_id variant 1

anyOf variant 1: The reward's Flint ID..

- Value shape: string. The reward's Flint ID. The reward's Flint ID. pattern: `^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyr_01KEZF7C00GZKT1QDMQAHRE08N"`. 

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.loyalty_reward_id variant 2

anyOf variant 2.

- Value shape: null. The reward's Flint ID. 

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.name

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.name variant 1

anyOf variant 1: Name shown in the catalog and on an order's discount line..

- Value shape: string. Name shown in the catalog and on an order's discount line. Name shown in the catalog and on an order's discount line. minLength: `1`. maxLength: `255`. 

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.name variant 2

anyOf variant 2.

- Value shape: null. Name shown in the catalog and on an order's discount line. 

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.points_cost

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.points_cost variant 1

anyOf variant 1: Number of points required for this reward..

- Value shape: integer. Number of points required for this reward. Number of points required for this reward. Format: `int64`. minimum: `1`. maximum: `10000000`. 

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.points_cost variant 2

anyOf variant 2.

- Value shape: null. Number of points required for this reward. 

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.status

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.status variant 1

anyOf variant 1: Whether the reward is active, paused, or archived..

- Value shape: string. Whether the reward is active, paused, or archived. Values: `"active"`, `"inactive"`, `"archived"`.

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.status variant 2

anyOf variant 2.

- Value shape: null. Whether the reward is active, paused, or archived. 

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.type

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.type variant 1

anyOf variant 1: The reward's kind. Set on create..

- Value shape: string. The reward's kind. Set on create. Values: `"discount"`.

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.type variant 2

anyOf variant 2.

- Value shape: null. The reward's kind. Set on create. 

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.updated_at

Declared alternatives: [LoyaltyProgramArchivedInstalledMerchantsEventInput.data.previous_attributes.updated_at](../models/LoyaltyProgramArchivedInstalledMerchantsEventInput.md#loyaltyprogramarchivedinstalledmerchantseventinputdataprevious_attributesupdated_at).

### LoyaltyRewardArchivedInstalledMerchantsEventInput.data.previous_attributes.version

Declared alternatives: [BuyerExpandedPaymentIntentSummaryPreviousAttributesInput.version](../models/BuyerExpandedPaymentIntentSummaryPreviousAttributesInput.md#buyerexpandedpaymentintentsummarypreviousattributesinputversion).

### LoyaltyRewardArchivedInstalledMerchantsEventInput.source

Field definitions: [BalanceTransactionCreatedInstalledMerchantsEventInput.source](../models/BalanceTransactionCreatedInstalledMerchantsEventInput.md#balancetransactioncreatedinstalledmerchantseventinputsource).

