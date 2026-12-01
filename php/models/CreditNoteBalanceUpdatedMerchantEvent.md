[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreditNoteBalanceUpdatedMerchantEvent

The `credit_note.balance_updated` webhook payload for the `merchant` event source.

Fields shared by merchant webhook payloads.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. |
| `data` | Required | [CreditNoteBalanceUpdatedMerchantEventData](../models/CreditNoteBalanceUpdatedMerchantEventData.md#creditnotebalanceupdatedmerchanteventdata) | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/CreditNoteBalanceUpdatedMerchantEvent.md#creditnotebalanceupdatedmerchanteventdata-fields-1). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"merchant"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"credit_note.balance_updated"`. |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. |
| `mode` | Required | string | Environment used for this resource or request. Values: `"test"`, `"live"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `request` | Required | [CreditNoteBalanceUpdatedMerchantEventRequest](../models/CreditNoteBalanceUpdatedMerchantEventRequest.md#creditnotebalanceupdatedmerchanteventrequest) or null | The originating request. `null` when the event has no originating request ID. |
| `sandbox_id` | Optional | string | Public sandbox ID for this event. Present exactly when mode is test; omitted in live mode. |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. |

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. `actor`: [field definitions](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor). |
| `object` | Required | object | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. `object`: [field definitions](../models/CreditNoteBalanceUpdatedMerchantEvent.md#creditnotebalanceupdatedmerchanteventdata-fields-1object). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/CreditNoteBalanceUpdatedMerchantEvent.md#creditnotebalanceupdatedmerchanteventdata-fields-1previous_attributes). |

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.actor

Field definitions: [ApiKeyCreatedEvent.data fields 1.actor](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.

Field definitions: [shared fields](CreditNoteBalanceUpdatedMerchantEventDataObject.md#creditnotebalanceupdatedmerchanteventdataobject).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.object.invoice

Field definitions: [CreditNoteResponse.data.invoice](../models/CreditNoteResponse.md#creditnoteresponsedatainvoice).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.object.line_items[]

Field definitions: [CreditNoteResponse.data.line_items[]](../models/CreditNoteResponse.md#creditnoteresponsedataline_items).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.object.tax_breakdowns[]

Declared alternatives: [CreditNoteResponse.data.tax_breakdowns[]](../models/CreditNoteResponse.md#creditnoteresponsedatatax_breakdowns).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.object.tax_currency_conversions[]

Field definitions: [CreditNoteResponse.data.tax_currency_conversions[]](../models/CreditNoteResponse.md#creditnoteresponsedatatax_currency_conversions).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

Field definitions: [shared fields](CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributes).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes.created_at

Declared alternatives: [CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.created_at](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributescreated_at).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes.credit_note_id

Declared alternatives: [CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.credit_note_id](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributescredit_note_id).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes.credit_note_number

Declared alternatives: [CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.credit_note_number](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributescredit_note_number).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes.external_reference_id

Declared alternatives: [CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.external_reference_id](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesexternal_reference_id).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes.invoice

Declared alternatives: [CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesinvoice).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes.invoice_id

Declared alternatives: [CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice_id](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesinvoice_id).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes.issued_at

Declared alternatives: [CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.issued_at](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesissued_at).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes.latest_refund_status

Declared alternatives: [CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.latest_refund_status](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributeslatest_refund_status).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes.line_items

Declared alternatives: [CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.line_items](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesline_items).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes.memo

Declared alternatives: [CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.memo](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesmemo).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes.merchant_id

Declared alternatives: [CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.merchant_id](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesmerchant_id).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes.reason

Declared alternatives: [CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.reason](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesreason).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes.status

Declared alternatives: [CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.status](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesstatus).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes.supported_actions

Declared alternatives: [CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.supported_actions](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributessupported_actions).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes.tax_breakdowns

Declared alternatives: [CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributestax_breakdowns).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes.tax_currency_conversions

Declared alternatives: [CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_currency_conversions](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributestax_currency_conversions).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes.updated_at

Declared alternatives: [CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.updated_at](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesupdated_at).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes.version

Declared alternatives: [CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.version](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesversion).

### CreditNoteBalanceUpdatedMerchantEvent.data fields 1.previous_attributes.voided_at

Declared alternatives: [CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.voided_at](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesvoided_at).

