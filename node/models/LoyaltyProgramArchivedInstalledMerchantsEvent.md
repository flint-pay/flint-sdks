[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyProgramArchivedInstalledMerchantsEvent

The `loyalty_program.archived` webhook payload for the `installed_merchants` event source.

Fields shared by partner webhook payloads.



| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. Example: `"2026-08-02"`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `data` | Required | object | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/LoyaltyProgramArchivedInstalledMerchantsEvent.md#loyaltyprogramarchivedinstalledmerchantseventdata). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"installed_merchants"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"loyalty_program.archived"`. |
| `partner_app_id` | Required | string | ID of the partner app that owns the receiving endpoint. Example: `"papp_01KEZF7C00Y8VMXYZ1GNPP3WHV"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `source` | Required | [WebhookEventSource](../models/WebhookEventSource.md#webhookeventsource) and object | The merchant and partner app install this event concerns, with environment details for installed-merchant events. The merchant and partner app install the event concerns. Environment fields are present for installed-merchant events. `source`: [field definitions](../models/BalanceTransactionCreatedInstalledMerchantsEvent.md#balancetransactioncreatedinstalledmerchantseventsource). |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. Example: `"whev_01KEZF7C00362MS3HV970TRZGS"`. |

### LoyaltyProgramArchivedInstalledMerchantsEvent.data

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. |
| `object` | Required | object | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. `object`: [field definitions](../models/LoyaltyProgramArchivedInstalledMerchantsEvent.md#loyaltyprogramarchivedinstalledmerchantseventdataobject). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/LoyaltyProgramArchivedInstalledMerchantsEvent.md#loyaltyprogramarchivedinstalledmerchantseventdataprevious_attributes). |

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.

Field definitions: [shared fields](LoyaltyProgram.md#loyaltyprogram).

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.object.metadata

Field definitions: [CheckoutSession.metadata](../models/CheckoutSession.md#checkoutsessionmetadata).

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.object.points_name

Field definitions: [BuyerLoyaltyProgram.points_name](../models/BuyerLoyaltyProgram.md#buyerloyaltyprogrampoints_name).

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `automatic_enrollment_enabled` | Optional | boolean or null | Automatically enrolls an eligible customer on their first paid order. `automatic_enrollment_enabled`: [declared alternatives](../models/LoyaltyProgramArchivedInstalledMerchantsEvent.md#loyaltyprogramarchivedinstalledmerchantseventdataprevious_attributesautomatic_enrollment_enabled). |
| `created_at` | Optional | string or null | When the resource was created. `created_at`: [declared alternatives](../models/LoyaltyAccountArchivedInstalledMerchantsEvent.md#loyaltyaccountarchivedinstalledmerchantseventdataprevious_attributescreated_at). |
| `earning_enabled` | Optional | boolean or null | Controls new order earning decisions. Existing earned points can still be taken back after refunds. `earning_enabled`: [declared alternatives](../models/LoyaltyProgramArchivedInstalledMerchantsEvent.md#loyaltyprogramarchivedinstalledmerchantseventdataprevious_attributesearning_enabled). |
| `earning_rules` | Optional | Array of [LoyaltyEarningRulePreviousAttributes](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributes) or null | Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. `earning_rules`: [declared alternatives](../models/LoyaltyProgramArchivedInstalledMerchantsEvent.md#loyaltyprogramarchivedinstalledmerchantseventdataprevious_attributesearning_rules). |
| `loyalty_program_id` | Optional | string or null | The program's Flint ID. `loyalty_program_id`: [declared alternatives](../models/LoyaltyProgramArchivedInstalledMerchantsEvent.md#loyaltyprogramarchivedinstalledmerchantseventdataprevious_attributesloyalty_program_id). |
| `metadata` | Optional | [MetadataMap](../models/MetadataMap.md#metadatamap) or null | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. `metadata`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEvent.md#checkoutsessionclosedinstalledmerchantseventdataprevious_attributesmetadata). |
| `name` | Optional | string or null | Name of the program shown to buyers. `name`: [declared alternatives](../models/LoyaltyProgramArchivedInstalledMerchantsEvent.md#loyaltyprogramarchivedinstalledmerchantseventdataprevious_attributesname). |
| `points_name` | Optional | [LoyaltyPointsNamePreviousAttributes](../models/LoyaltyPointsNamePreviousAttributes.md#loyaltypointsnamepreviousattributes) or null | The singular and plural names of the program's points. |
| `redemption_enabled` | Optional | boolean or null | Allows new reward applications while the program is active. `redemption_enabled`: [declared alternatives](../models/LoyaltyProgramArchivedInstalledMerchantsEvent.md#loyaltyprogramarchivedinstalledmerchantseventdataprevious_attributesredemption_enabled). |
| `status` | Optional | string or null | Whether the program is active, paused, or archived. Values: `"active"`, `"inactive"`, `"archived"`. `status`: [declared alternatives](../models/LoyaltyProgramArchivedInstalledMerchantsEvent.md#loyaltyprogramarchivedinstalledmerchantseventdataprevious_attributesstatus). |
| `updated_at` | Optional | string or null | When the resource last changed. `updated_at`: [declared alternatives](../models/LoyaltyProgramArchivedInstalledMerchantsEvent.md#loyaltyprogramarchivedinstalledmerchantseventdataprevious_attributesupdated_at). |
| `version` | Optional | integer or null | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. `version`: [declared alternatives](../models/BuyerExpandedPaymentIntentSummaryPreviousAttributes.md#buyerexpandedpaymentintentsummarypreviousattributesversion). |

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.automatic_enrollment_enabled

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.automatic_enrollment_enabled variant 1

anyOf variant 1: Automatically enrolls an eligible customer on their first paid order..

- Value shape: boolean. Automatically enrolls an eligible customer on their first paid order. 

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.automatic_enrollment_enabled variant 2

anyOf variant 2.

- Value shape: null. Automatically enrolls an eligible customer on their first paid order. 

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.created_at

Declared alternatives: [LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.created_at](../models/LoyaltyAccountArchivedInstalledMerchantsEvent.md#loyaltyaccountarchivedinstalledmerchantseventdataprevious_attributescreated_at).

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.earning_enabled

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.earning_enabled variant 1

anyOf variant 1: Controls new order earning decisions. Existing earned points can still be taken back after refunds..

- Value shape: boolean. Controls new order earning decisions. Existing earned points can still be taken back after refunds. 

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.earning_enabled variant 2

anyOf variant 2.

- Value shape: null. Controls new order earning decisions. Existing earned points can still be taken back after refunds. 

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.earning_rules

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.earning_rules variant 1

anyOf variant 1: Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect..

- Value shape: (Array of ([LoyaltyEarningRulePreviousAttributes](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributes) and ([LoyaltySpendEarningRulePreviousAttributes](../models/LoyaltySpendEarningRulePreviousAttributes.md#loyaltyspendearningrulepreviousattributes) or [LoyaltyOrderEarningRulePreviousAttributes](../models/LoyaltyOrderEarningRulePreviousAttributes.md#loyaltyorderearningrulepreviousattributes) or [LoyaltyItemEarningRulePreviousAttributes](../models/LoyaltyItemEarningRulePreviousAttributes.md#loyaltyitemearningrulepreviousattributes) or [LoyaltyEnrollmentEarningRulePreviousAttributes](../models/LoyaltyEnrollmentEarningRulePreviousAttributes.md#loyaltyenrollmentearningrulepreviousattributes)))). Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. maxItems: `20`. 

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.earning_rules variant 2

anyOf variant 2.

- Value shape: null. Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. 

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.loyalty_program_id

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.loyalty_program_id variant 1

anyOf variant 1: The program's Flint ID..

- Value shape: string. The program's Flint ID. The program's Flint ID. pattern: `^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyp_01KEZF7C0083JRQXG1X4BTTXX3"`. 

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.loyalty_program_id variant 2

anyOf variant 2.

- Value shape: null. The program's Flint ID. 

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.metadata

Declared alternatives: [CheckoutSessionClosedInstalledMerchantsEvent.data.previous_attributes.metadata](../models/CheckoutSessionClosedInstalledMerchantsEvent.md#checkoutsessionclosedinstalledmerchantseventdataprevious_attributesmetadata).

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.name

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.name variant 1

anyOf variant 1: Name of the program shown to buyers..

- Value shape: string. Name of the program shown to buyers. Name of the program shown to buyers. minLength: `1`. maxLength: `255`. 

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.name variant 2

anyOf variant 2.

- Value shape: null. Name of the program shown to buyers. 

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.redemption_enabled

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.redemption_enabled variant 1

anyOf variant 1: Allows new reward applications while the program is active..

- Value shape: boolean. Allows new reward applications while the program is active. 

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.redemption_enabled variant 2

anyOf variant 2.

- Value shape: null. Allows new reward applications while the program is active. 

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.status

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.status variant 1

anyOf variant 1: Whether the program is active, paused, or archived..

- Value shape: string. Whether the program is active, paused, or archived. Values: `"active"`, `"inactive"`, `"archived"`.

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.status variant 2

anyOf variant 2.

- Value shape: null. Whether the program is active, paused, or archived. 

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.updated_at

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.updated_at variant 1

anyOf variant 1: When the resource last changed..

- Value shape: string. When the resource last changed. When the resource last changed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.updated_at variant 2

anyOf variant 2.

- Value shape: null. When the resource last changed. 

### LoyaltyProgramArchivedInstalledMerchantsEvent.data.previous_attributes.version

Declared alternatives: [BuyerExpandedPaymentIntentSummaryPreviousAttributes.version](../models/BuyerExpandedPaymentIntentSummaryPreviousAttributes.md#buyerexpandedpaymentintentsummarypreviousattributesversion).

### LoyaltyProgramArchivedInstalledMerchantsEvent.source

Field definitions: [BalanceTransactionCreatedInstalledMerchantsEvent.source](../models/BalanceTransactionCreatedInstalledMerchantsEvent.md#balancetransactioncreatedinstalledmerchantseventsource).

