[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CustomFieldAnswerDropdownPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `custom_field_type` | Optional | (string or null) | The kind of field answered, which determines the type of `value`. Values: `"dropdown"`. `custom_field_type`: [declared alternatives](../models/CustomFieldAnswerDropdownPreviousAttributes.md#customfieldanswerdropdownpreviousattributescustom_field_type). |
| `key` | Optional | string or null | The field's `key` when checkout started. `key`: [declared alternatives](../models/CustomFieldAnswerCheckboxPreviousAttributes.md#customfieldanswercheckboxpreviousattributeskey). |
| `label` | Optional | string or null | The question the buyer saw: the field's `label` when checkout started. `label`: [declared alternatives](../models/CustomFieldAnswerCheckboxPreviousAttributes.md#customfieldanswercheckboxpreviousattributeslabel). |
| `payment_link_custom_field_id` | Optional | string or null | Present for payment link answers. Identifies the payment link field the buyer answered, even if the link has since changed. `payment_link_custom_field_id`: [declared alternatives](../models/CustomFieldAnswerCheckboxPreviousAttributes.md#customfieldanswercheckboxpreviousattributespayment_link_custom_field_id). |
| `value` | Optional | ((string or boolean) or null) and (string or null) | The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. The option the buyer chose when checkout started. Only the last four digits of a stored card number are visible. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. The option the buyer chose when checkout started. Only the last four digits of a stored card number are visible. `value`: [declared alternatives](../models/CustomFieldAnswerDropdownPreviousAttributes.md#customfieldanswerdropdownpreviousattributesvalue). |

### CustomFieldAnswerDropdownPreviousAttributes.custom_field_type

### CustomFieldAnswerDropdownPreviousAttributes.custom_field_type variant 1, 3

anyOf group 1 variant 1: The kind of field answered, which determines the type of `value`.; anyOf group 2 variant 1.

- Value shape: string. The kind of field answered, which determines the type of `value`. Values: `"dropdown"`.

### CustomFieldAnswerDropdownPreviousAttributes.custom_field_type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. The kind of field answered, which determines the type of `value`. 

### CustomFieldAnswerDropdownPreviousAttributes.key

Declared alternatives: [CustomFieldAnswerCheckboxPreviousAttributes.key](../models/CustomFieldAnswerCheckboxPreviousAttributes.md#customfieldanswercheckboxpreviousattributeskey).

### CustomFieldAnswerDropdownPreviousAttributes.label

Declared alternatives: [CustomFieldAnswerCheckboxPreviousAttributes.label](../models/CustomFieldAnswerCheckboxPreviousAttributes.md#customfieldanswercheckboxpreviousattributeslabel).

### CustomFieldAnswerDropdownPreviousAttributes.payment_link_custom_field_id

Declared alternatives: [CustomFieldAnswerCheckboxPreviousAttributes.payment_link_custom_field_id](../models/CustomFieldAnswerCheckboxPreviousAttributes.md#customfieldanswercheckboxpreviousattributespayment_link_custom_field_id).

### CustomFieldAnswerDropdownPreviousAttributes.value

### CustomFieldAnswerDropdownPreviousAttributes.value variant 1

anyOf group 1 variant 1: The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`.; anyOf variant 1.

- Value shape: string. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. The option the buyer chose when checkout started. Only the last four digits of a stored card number are visible. minLength: `1`. maxLength: `4096`. 

### CustomFieldAnswerDropdownPreviousAttributes.value variant 2

anyOf group 1 variant 1: The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`.; anyOf variant 2.

- Value shape: boolean. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. The option the buyer chose when checkout started. Only the last four digits of a stored card number are visible. 

### CustomFieldAnswerDropdownPreviousAttributes.value variant 3, 5

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. The option the buyer chose when checkout started. Only the last four digits of a stored card number are visible. 

### CustomFieldAnswerDropdownPreviousAttributes.value variant 4

anyOf group 2 variant 1: The option the buyer chose when checkout started. Only the last four digits of a stored card number are visible..

- Value shape: string. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. The option the buyer chose when checkout started. Only the last four digits of a stored card number are visible. The option the buyer chose when checkout started. Only the last four digits of a stored card number are visible. minLength: `1`. maxLength: `4096`. 

