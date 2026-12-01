[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## GiftCardImportAllowanceCanceledEventInput

The `gift_card_import_allowance.canceled` webhook payload for the `merchant` event source.

Fields shared by merchant webhook payloads.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. Example: `"2026-08-02"`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `data` | Required | object | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/GiftCardImportAllowanceCanceledEventInput.md#giftcardimportallowancecanceledeventinputdata). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"merchant"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"gift_card_import_allowance.canceled"`. |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. Example: `"mer_01KEZF7C00KPYH1DDFPCCX3B6E"`. |
| `mode` | Required | string | Environment used for this resource or request. Values: `"test"`, `"live"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `request` | Required | object or null | The originating request. `null` when the event has no originating request ID. `request`: [field definitions](../models/ApiKeyCreatedEventInput.md#apikeycreatedeventinputrequest). |
| `sandbox_id` | Optional | string | Public sandbox ID for this event. Present exactly when mode is test; omitted in live mode. Example: `"test_01KEZF7C00JC77HTMTB2XHNPE0"`. |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. Example: `"whev_01KEZF7C00362MS3HV970TRZGS"`. |

### GiftCardImportAllowanceCanceledEventInput.data

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActorInput](../models/ReturnActorInput.md#returnactorinput) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. |
| `object` | Required | object | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. `object`: [field definitions](../models/GiftCardImportAllowanceCanceledEventInput.md#giftcardimportallowancecanceledeventinputdataobject). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/GiftCardImportAllowanceCanceledEventInput.md#giftcardimportallowancecanceledeventinputdataprevious_attributes). |

### GiftCardImportAllowanceCanceledEventInput.data.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.

Field definitions: [shared fields](GiftCardImportAllowanceInput.md#giftcardimportallowanceinput).

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | The amount approved, in USD. |
| `approved_by_user_id` | Optional | string or null | The Dashboard user who approved the allowance. `approved_by_user_id`: [declared alternatives](../models/GiftCardImportAllowanceCanceledEventInput.md#giftcardimportallowancecanceledeventinputdataprevious_attributesapproved_by_user_id). |
| `canceled_at` | Optional | string or null | When the allowance was canceled or replaced. Present when status is canceled. `canceled_at`: [declared alternatives](../models/GiftCardImportAllowanceCanceledEventInput.md#giftcardimportallowancecanceledeventinputdataprevious_attributescanceled_at). |
| `canceled_by_user_id` | Optional | string or null | The Dashboard user who canceled the allowance or approved its replacement. Present when status is canceled. `canceled_by_user_id`: [declared alternatives](../models/GiftCardImportAllowanceCanceledEventInput.md#giftcardimportallowancecanceledeventinputdataprevious_attributescanceled_by_user_id). |
| `created_at` | Optional | string or null | When the allowance was approved and became available. `created_at`: [declared alternatives](../models/GiftCardImportAllowanceCanceledEventInput.md#giftcardimportallowancecanceledeventinputdataprevious_attributescreated_at). |
| `expires_at` | Optional | string or null | The exclusive end of the approved window. `expires_at`: [declared alternatives](../models/GiftCardImportAllowanceCanceledEventInput.md#giftcardimportallowancecanceledeventinputdataprevious_attributesexpires_at). |
| `gift_card_import_allowance_id` | Optional | string or null | The unique ID of this approval. `gift_card_import_allowance_id`: [declared alternatives](../models/GiftCardImportAllowanceCanceledEventInput.md#giftcardimportallowancecanceledeventinputdataprevious_attributesgift_card_import_allowance_id). |
| `import_id` | Optional | string or null | The waiting import this allowance was approved for, when present. `import_id`: [declared alternatives](../models/GiftCardImportAllowanceCanceledEventInput.md#giftcardimportallowancecanceledeventinputdataprevious_attributesimport_id). |
| `remaining_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | The unused amount in USD while active. Zero after the allowance ends. |
| `status` | Optional | string or null | The current status. The allowance reads as expired once its window ends. Values: `"active"`, `"used_up"`, `"expired"`, `"canceled"`. `status`: [declared alternatives](../models/GiftCardImportAllowanceCanceledEventInput.md#giftcardimportallowancecanceledeventinputdataprevious_attributesstatus). |
| `used_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | The value already drawn from this allowance, in USD. |
| `used_up_at` | Optional | string or null | When the allowance was fully drawn. Present when status is used_up. `used_up_at`: [declared alternatives](../models/GiftCardImportAllowanceCanceledEventInput.md#giftcardimportallowancecanceledeventinputdataprevious_attributesused_up_at). |

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.approved_by_user_id

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.approved_by_user_id variant 1

anyOf variant 1: The Dashboard user who approved the allowance..

- Value shape: string. The Dashboard user who approved the allowance. The Dashboard user who approved the allowance. Example: `"usr_01KEZF7C00YC8757ZYP9727JM0"`. 

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.approved_by_user_id variant 2

anyOf variant 2.

- Value shape: null. The Dashboard user who approved the allowance. 

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.canceled_at

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.canceled_at variant 1

anyOf variant 1: When the allowance was canceled or replaced. Present when status is canceled..

- Value shape: string. When the allowance was canceled or replaced. Present when status is canceled. When the allowance was canceled or replaced. Present when status is canceled. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.canceled_at variant 2

anyOf variant 2.

- Value shape: null. When the allowance was canceled or replaced. Present when status is canceled. 

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.canceled_by_user_id

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.canceled_by_user_id variant 1

anyOf variant 1: The Dashboard user who canceled the allowance or approved its replacement. Present when status is canceled..

- Value shape: string. The Dashboard user who canceled the allowance or approved its replacement. Present when status is canceled. The Dashboard user who canceled the allowance or approved its replacement. Present when status is canceled. Example: `"usr_01KEZF7C00YC8757ZYP9727JM0"`. 

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.canceled_by_user_id variant 2

anyOf variant 2.

- Value shape: null. The Dashboard user who canceled the allowance or approved its replacement. Present when status is canceled. 

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.created_at

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.created_at variant 1

anyOf variant 1: When the allowance was approved and became available..

- Value shape: string. When the allowance was approved and became available. When the allowance was approved and became available. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.created_at variant 2

anyOf variant 2.

- Value shape: null. When the allowance was approved and became available. 

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.expires_at

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.expires_at variant 1

anyOf variant 1: The exclusive end of the approved window..

- Value shape: string. The exclusive end of the approved window. The exclusive end of the approved window. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.expires_at variant 2

anyOf variant 2.

- Value shape: null. The exclusive end of the approved window. 

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.gift_card_import_allowance_id

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.gift_card_import_allowance_id variant 1

anyOf variant 1: The unique ID of this approval..

- Value shape: string. The unique ID of this approval. The unique ID of this approval. Example: `"gcia_01KEZF7C00BNW626J5KDAZ1886"`. 

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.gift_card_import_allowance_id variant 2

anyOf variant 2.

- Value shape: null. The unique ID of this approval. 

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.import_id

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.import_id variant 1

anyOf variant 1: The waiting import this allowance was approved for, when present..

- Value shape: string. The waiting import this allowance was approved for, when present. The waiting import this allowance was approved for, when present. Example: `"imp_01KEZF7C001SNC628JC5FXZ3KT"`. 

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.import_id variant 2

anyOf variant 2.

- Value shape: null. The waiting import this allowance was approved for, when present. 

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.status

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.status variant 1

anyOf variant 1: The current status. The allowance reads as expired once its window ends..

- Value shape: string. The current status. The allowance reads as expired once its window ends. Values: `"active"`, `"used_up"`, `"expired"`, `"canceled"`.

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.status variant 2

anyOf variant 2.

- Value shape: null. The current status. The allowance reads as expired once its window ends. 

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.used_up_at

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.used_up_at variant 1

anyOf variant 1: When the allowance was fully drawn. Present when status is used_up..

- Value shape: string. When the allowance was fully drawn. Present when status is used_up. When the allowance was fully drawn. Present when status is used_up. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### GiftCardImportAllowanceCanceledEventInput.data.previous_attributes.used_up_at variant 2

anyOf variant 2.

- Value shape: null. When the allowance was fully drawn. Present when status is used_up. 

### GiftCardImportAllowanceCanceledEventInput.request

Field definitions: [ApiKeyCreatedEventInput.request](../models/ApiKeyCreatedEventInput.md#apikeycreatedeventinputrequest).

