[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## GiftCardImportAllowanceCanceledEvent

The `gift_card_import_allowance.canceled` webhook payload for the `merchant` event source.

Fields shared by merchant webhook payloads.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. |
| `data` | Required | [GiftCardImportAllowanceCanceledEventData](../models/GiftCardImportAllowanceCanceledEventData.md#giftcardimportallowancecanceledeventdata) | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"merchant"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"gift_card_import_allowance.canceled"`. |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. |
| `mode` | Required | string | Environment used for this resource or request. Values: `"test"`, `"live"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `request` | Required | [GiftCardImportAllowanceCanceledEventRequest](../models/GiftCardImportAllowanceCanceledEventRequest.md#giftcardimportallowancecanceledeventrequest) or null | The originating request. `null` when the event has no originating request ID. |
| `sandbox_id` | Optional | string | Public sandbox ID for this event. Present exactly when mode is test; omitted in live mode. |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. |

### GiftCardImportAllowanceCanceledEvent.data fields 1

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. `actor`: [field definitions](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor). |
| `object` | Required | object | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. `object`: [field definitions](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1object). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributes). |

### GiftCardImportAllowanceCanceledEvent.data fields 1.actor

Field definitions: [ApiKeyCreatedEvent.data fields 1.actor](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor).

### GiftCardImportAllowanceCanceledEvent.data fields 1.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.

Field definitions: [shared fields](GiftCardImportAllowanceCanceledEventDataObject.md#giftcardimportallowancecanceledeventdataobject).

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

Field definitions: [shared fields](GiftCardImportAllowanceCanceledEventDataPreviousAttributes.md#giftcardimportallowancecanceledeventdatapreviousattributes).

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.approved_by_user_id

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.approved_by_user_id variant 1

anyOf variant 1: The Dashboard user who approved the allowance..

- Value shape: string. The Dashboard user who approved the allowance. 

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.approved_by_user_id variant 2

anyOf variant 2.

- Value shape: null. The Dashboard user who approved the allowance. 

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.canceled_at

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.canceled_at variant 1

anyOf variant 1: When the allowance was canceled or replaced. Present when status is canceled..

- Value shape: string. When the allowance was canceled or replaced. Present when status is canceled. When the allowance was canceled or replaced. Present when status is canceled. Format: `date-time`. 

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.canceled_at variant 2

anyOf variant 2.

- Value shape: null. When the allowance was canceled or replaced. Present when status is canceled. 

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.canceled_by_user_id

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.canceled_by_user_id variant 1

anyOf variant 1: The Dashboard user who canceled the allowance or approved its replacement. Present when status is canceled..

- Value shape: string. The Dashboard user who canceled the allowance or approved its replacement. Present when status is canceled. 

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.canceled_by_user_id variant 2

anyOf variant 2.

- Value shape: null. The Dashboard user who canceled the allowance or approved its replacement. Present when status is canceled. 

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.created_at

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.created_at variant 1

anyOf variant 1: When the allowance was approved and became available..

- Value shape: string. When the allowance was approved and became available. When the allowance was approved and became available. Format: `date-time`. 

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.created_at variant 2

anyOf variant 2.

- Value shape: null. When the allowance was approved and became available. 

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.expires_at

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.expires_at variant 1

anyOf variant 1: The exclusive end of the approved window..

- Value shape: string. The exclusive end of the approved window. The exclusive end of the approved window. Format: `date-time`. 

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.expires_at variant 2

anyOf variant 2.

- Value shape: null. The exclusive end of the approved window. 

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.gift_card_import_allowance_id

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.gift_card_import_allowance_id variant 1

anyOf variant 1: The unique ID of this approval..

- Value shape: string. The unique ID of this approval. 

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.gift_card_import_allowance_id variant 2

anyOf variant 2.

- Value shape: null. The unique ID of this approval. 

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.import_id

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.import_id variant 1

anyOf variant 1: The waiting import this allowance was approved for, when present..

- Value shape: string. The waiting import this allowance was approved for, when present. 

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.import_id variant 2

anyOf variant 2.

- Value shape: null. The waiting import this allowance was approved for, when present. 

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.status

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.status variant 1

anyOf variant 1: The current status. The allowance reads as expired once its window ends..

- Value shape: string. The current status. The allowance reads as expired once its window ends. Values: `"active"`, `"used_up"`, `"expired"`, `"canceled"`.

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.status variant 2

anyOf variant 2.

- Value shape: null. The current status. The allowance reads as expired once its window ends. 

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.used_up_at

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.used_up_at variant 1

anyOf variant 1: When the allowance was fully drawn. Present when status is used_up..

- Value shape: string. When the allowance was fully drawn. Present when status is used_up. When the allowance was fully drawn. Present when status is used_up. Format: `date-time`. 

### GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.used_up_at variant 2

anyOf variant 2.

- Value shape: null. When the allowance was fully drawn. Present when status is used_up. 

