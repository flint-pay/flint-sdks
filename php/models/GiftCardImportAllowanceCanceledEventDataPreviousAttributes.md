[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## GiftCardImportAllowanceCanceledEventDataPreviousAttributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The amount approved, in USD. |
| `approved_by_user_id` | Optional | string or null | The Dashboard user who approved the allowance. `approved_by_user_id`: [declared alternatives](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributesapproved_by_user_id). |
| `canceled_at` | Optional | string or null | When the allowance was canceled or replaced. Present when status is canceled. `canceled_at`: [declared alternatives](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributescanceled_at). |
| `canceled_by_user_id` | Optional | string or null | The Dashboard user who canceled the allowance or approved its replacement. Present when status is canceled. `canceled_by_user_id`: [declared alternatives](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributescanceled_by_user_id). |
| `created_at` | Optional | string or null | When the allowance was approved and became available. `created_at`: [declared alternatives](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributescreated_at). |
| `expires_at` | Optional | string or null | The exclusive end of the approved window. `expires_at`: [declared alternatives](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributesexpires_at). |
| `gift_card_import_allowance_id` | Optional | string or null | The unique ID of this approval. `gift_card_import_allowance_id`: [declared alternatives](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributesgift_card_import_allowance_id). |
| `import_id` | Optional | string or null | The waiting import this allowance was approved for, when present. `import_id`: [declared alternatives](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributesimport_id). |
| `remaining_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The unused amount in USD while active. Zero after the allowance ends. |
| `status` | Optional | string or null | The current status. The allowance reads as expired once its window ends. Values: `"active"`, `"used_up"`, `"expired"`, `"canceled"`. `status`: [declared alternatives](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributesstatus). |
| `used_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The value already drawn from this allowance, in USD. |
| `used_up_at` | Optional | string or null | When the allowance was fully drawn. Present when status is used_up. `used_up_at`: [declared alternatives](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributesused_up_at). |

### GiftCardImportAllowanceCanceledEventDataPreviousAttributes.approved_by_user_id

Declared alternatives: [GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.approved_by_user_id](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributesapproved_by_user_id).

### GiftCardImportAllowanceCanceledEventDataPreviousAttributes.canceled_at

Declared alternatives: [GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.canceled_at](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributescanceled_at).

### GiftCardImportAllowanceCanceledEventDataPreviousAttributes.canceled_by_user_id

Declared alternatives: [GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.canceled_by_user_id](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributescanceled_by_user_id).

### GiftCardImportAllowanceCanceledEventDataPreviousAttributes.created_at

Declared alternatives: [GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.created_at](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributescreated_at).

### GiftCardImportAllowanceCanceledEventDataPreviousAttributes.expires_at

Declared alternatives: [GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.expires_at](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributesexpires_at).

### GiftCardImportAllowanceCanceledEventDataPreviousAttributes.gift_card_import_allowance_id

Declared alternatives: [GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.gift_card_import_allowance_id](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributesgift_card_import_allowance_id).

### GiftCardImportAllowanceCanceledEventDataPreviousAttributes.import_id

Declared alternatives: [GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.import_id](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributesimport_id).

### GiftCardImportAllowanceCanceledEventDataPreviousAttributes.status

Declared alternatives: [GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.status](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributesstatus).

### GiftCardImportAllowanceCanceledEventDataPreviousAttributes.used_up_at

Declared alternatives: [GiftCardImportAllowanceCanceledEvent.data fields 1.previous_attributes.used_up_at](../models/GiftCardImportAllowanceCanceledEvent.md#giftcardimportallowancecanceledeventdata-fields-1previous_attributesused_up_at).

