[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CustomFieldAnswerTextareaPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `custom_field_type` | Optional | (string or null) | The kind of field answered, which determines the type of `value`. Values: `"textarea"`. `custom_field_type`: [declared alternatives](../models/CustomFieldAnswerTextareaPreviousAttributes.md#customfieldanswertextareapreviousattributescustom_field_type). |
| `key` | Optional | string or null | The field's `key` when checkout started. `key`: [declared alternatives](../models/CustomFieldAnswerCheckboxPreviousAttributes.md#customfieldanswercheckboxpreviousattributeskey). |
| `label` | Optional | string or null | The question the buyer saw: the field's `label` when checkout started. `label`: [declared alternatives](../models/CustomFieldAnswerCheckboxPreviousAttributes.md#customfieldanswercheckboxpreviousattributeslabel). |
| `payment_link_custom_field_id` | Optional | string or null | Present for payment link answers. Identifies the payment link field the buyer answered, even if the link has since changed. `payment_link_custom_field_id`: [declared alternatives](../models/CustomFieldAnswerCheckboxPreviousAttributes.md#customfieldanswercheckboxpreviousattributespayment_link_custom_field_id). |
| `value` | Optional | ((string or boolean) or null) and (string or null) | The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. The buyer's answer, from 1 to the field's `max_length` characters. Only the last four digits of a stored card number are visible. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. The buyer's answer, from 1 to the field's `max_length` characters. Only the last four digits of a stored card number are visible. `value`: [declared alternatives](../models/CustomFieldAnswerPreviousAttributes.md#customfieldanswerpreviousattributes-variant-1value). |

### CustomFieldAnswerTextareaPreviousAttributes.custom_field_type

### CustomFieldAnswerTextareaPreviousAttributes.custom_field_type variant 1, 3

anyOf group 1 variant 1: The kind of field answered, which determines the type of `value`.; anyOf group 2 variant 1.

- Value shape: string. The kind of field answered, which determines the type of `value`. Values: `"textarea"`.

### CustomFieldAnswerTextareaPreviousAttributes.custom_field_type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. The kind of field answered, which determines the type of `value`. 

### CustomFieldAnswerTextareaPreviousAttributes.key

Declared alternatives: [CustomFieldAnswerCheckboxPreviousAttributes.key](../models/CustomFieldAnswerCheckboxPreviousAttributes.md#customfieldanswercheckboxpreviousattributeskey).

### CustomFieldAnswerTextareaPreviousAttributes.label

Declared alternatives: [CustomFieldAnswerCheckboxPreviousAttributes.label](../models/CustomFieldAnswerCheckboxPreviousAttributes.md#customfieldanswercheckboxpreviousattributeslabel).

### CustomFieldAnswerTextareaPreviousAttributes.payment_link_custom_field_id

Declared alternatives: [CustomFieldAnswerCheckboxPreviousAttributes.payment_link_custom_field_id](../models/CustomFieldAnswerCheckboxPreviousAttributes.md#customfieldanswercheckboxpreviousattributespayment_link_custom_field_id).

### CustomFieldAnswerTextareaPreviousAttributes.value

Declared alternatives: [CustomFieldAnswerPreviousAttributes variant 1.value](../models/CustomFieldAnswerPreviousAttributes.md#customfieldanswerpreviousattributes-variant-1value).

