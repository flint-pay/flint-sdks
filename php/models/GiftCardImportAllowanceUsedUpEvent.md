[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## GiftCardImportAllowanceUsedUpEvent

The `gift_card_import_allowance.used_up` webhook payload for the `merchant` event source.

Fields shared by merchant webhook payloads.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. |
| `data` | Required | [GiftCardImportAllowanceUsedUpEventData](../models/GiftCardImportAllowanceUsedUpEventData.md#giftcardimportallowanceusedupeventdata) | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/GiftCardImportAllowanceUsedUpEvent.md#giftcardimportallowanceusedupeventdata-fields-1). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"merchant"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"gift_card_import_allowance.used_up"`. |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. |
| `mode` | Required | string | Environment used for this resource or request. Values: `"test"`, `"live"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `request` | Required | [GiftCardImportAllowanceUsedUpEventRequest](../models/GiftCardImportAllowanceUsedUpEventRequest.md#giftcardimportallowanceusedupeventrequest) or null | The originating request. `null` when the event has no originating request ID. |
| `sandbox_id` | Optional | string | Public sandbox ID for this event. Present exactly when mode is test; omitted in live mode. |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. |

### GiftCardImportAllowanceUsedUpEvent.data fields 1

The resource snapshot recorded for this event and rendered at the delivery API version.

Field definitions: [shared fields](GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1).

### GiftCardImportAllowanceUsedUpEvent.data fields 1.actor

Field definitions: [ApiKeyCreatedEvent.data fields 1.actor](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor).

### GiftCardImportAllowanceUsedUpEvent.data fields 1.object

Field definitions: [GiftCardImportAllowanceCanceledEvent.data fields 1.object](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1object).

### GiftCardImportAllowanceUsedUpEvent.data fields 1.previous_attributes

Field definitions: [GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributes).

