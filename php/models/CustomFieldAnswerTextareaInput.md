[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CustomFieldAnswerTextareaInput

One answer to a checkout session or payment link question. `custom_field_type` determines the type of `value`.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `custom_field_type` | Required | string | The kind of field answered, which determines the type of `value`. Values: `"textarea"`. |
| `key` | Required | string | The field's `key` when checkout started. minLength: `1`. maxLength: `243`. |
| `label` | Required | string | The question the buyer saw: the field's `label` when checkout started. minLength: `1`. maxLength: `255`. |
| `payment_link_custom_field_id` | Optional | string | Present for payment link answers. Identifies the payment link field the buyer answered, even if the link has since changed. pattern: `^plcf_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"plcf_01KEZF7C00JBQMP98WBXZA3RHS"`. |
| `value` | Required | (string or boolean) and string | The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. minLength: `1`. maxLength: `4096`. The buyer's answer, from 1 to the field's `max_length` characters. Only the last four digits of a stored card number are visible. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. minLength: `1`. maxLength: `4096`. The buyer's answer, from 1 to the field's `max_length` characters. Only the last four digits of a stored card number are visible. `value`: [declared alternatives](../models/CustomFieldAnswerInput.md#customfieldanswerinput-variant-1value). |

### CustomFieldAnswerTextareaInput.value

Declared alternatives: [CustomFieldAnswerInput variant 1.value](../models/CustomFieldAnswerInput.md#customfieldanswerinput-variant-1value).

