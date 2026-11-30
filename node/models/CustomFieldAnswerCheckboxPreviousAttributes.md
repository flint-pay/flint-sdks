[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CustomFieldAnswerCheckboxPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `custom_field_type` | Optional | (string or null) | The kind of field answered, which determines the type of `value`. Values: `"checkbox"`. `custom_field_type`: [declared alternatives](../models/CustomFieldAnswerCheckboxPreviousAttributes.md#customfieldanswercheckboxpreviousattributescustom_field_type). |
| `key` | Optional | string or null | The field's `key` when checkout started. `key`: [declared alternatives](../models/CustomFieldAnswerCheckboxPreviousAttributes.md#customfieldanswercheckboxpreviousattributeskey). |
| `label` | Optional | string or null | The question the buyer saw: the field's `label` when checkout started. `label`: [declared alternatives](../models/CustomFieldAnswerCheckboxPreviousAttributes.md#customfieldanswercheckboxpreviousattributeslabel). |
| `payment_link_custom_field_id` | Optional | string or null | Present for payment link answers. Identifies the payment link field the buyer answered, even if the link has since changed. `payment_link_custom_field_id`: [declared alternatives](../models/CustomFieldAnswerCheckboxPreviousAttributes.md#customfieldanswercheckboxpreviousattributespayment_link_custom_field_id). |
| `value` | Optional | ((string or boolean) or null) and (boolean or null) | The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. `true` when the buyer checked the box, `false` when they left an optional box unchecked. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. `true` when the buyer checked the box, `false` when they left an optional box unchecked. `value`: [declared alternatives](../models/CustomFieldAnswerCheckboxPreviousAttributes.md#customfieldanswercheckboxpreviousattributesvalue). |

### CustomFieldAnswerCheckboxPreviousAttributes.custom_field_type

### CustomFieldAnswerCheckboxPreviousAttributes.custom_field_type variant 1, 3

anyOf group 1 variant 1: The kind of field answered, which determines the type of `value`.; anyOf group 2 variant 1.

- Value shape: string. The kind of field answered, which determines the type of `value`. Values: `"checkbox"`.

### CustomFieldAnswerCheckboxPreviousAttributes.custom_field_type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. The kind of field answered, which determines the type of `value`. 

### CustomFieldAnswerCheckboxPreviousAttributes.key

### CustomFieldAnswerCheckboxPreviousAttributes.key variant 1

anyOf variant 1: The field's `key` when checkout started..

- Value shape: string. The field's `key` when checkout started. The field's `key` when checkout started. minLength: `1`. maxLength: `243`. 

### CustomFieldAnswerCheckboxPreviousAttributes.key variant 2

anyOf variant 2.

- Value shape: null. The field's `key` when checkout started. 

### CustomFieldAnswerCheckboxPreviousAttributes.label

### CustomFieldAnswerCheckboxPreviousAttributes.label variant 1

anyOf variant 1: The question the buyer saw: the field's `label` when checkout started..

- Value shape: string. The question the buyer saw: the field's `label` when checkout started. The question the buyer saw: the field's `label` when checkout started. minLength: `1`. maxLength: `255`. 

### CustomFieldAnswerCheckboxPreviousAttributes.label variant 2

anyOf variant 2.

- Value shape: null. The question the buyer saw: the field's `label` when checkout started. 

### CustomFieldAnswerCheckboxPreviousAttributes.payment_link_custom_field_id

### CustomFieldAnswerCheckboxPreviousAttributes.payment_link_custom_field_id variant 1

anyOf variant 1: Present for payment link answers. Identifies the payment link field the buyer answered, even if the link has since changed..

- Value shape: string. Present for payment link answers. Identifies the payment link field the buyer answered, even if the link has since changed. Present for payment link answers. Identifies the payment link field the buyer answered, even if the link has since changed. pattern: `^plcf_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"plcf_01KEZF7C00JBQMP98WBXZA3RHS"`. 

### CustomFieldAnswerCheckboxPreviousAttributes.payment_link_custom_field_id variant 2

anyOf variant 2.

- Value shape: null. Present for payment link answers. Identifies the payment link field the buyer answered, even if the link has since changed. 

### CustomFieldAnswerCheckboxPreviousAttributes.value

### CustomFieldAnswerCheckboxPreviousAttributes.value variant 1

anyOf group 1 variant 1: The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`.; anyOf variant 1.

- Value shape: string. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. `true` when the buyer checked the box, `false` when they left an optional box unchecked. minLength: `1`. maxLength: `4096`. 

### CustomFieldAnswerCheckboxPreviousAttributes.value variant 2

anyOf group 1 variant 1: The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`.; anyOf variant 2.

- Value shape: boolean. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. `true` when the buyer checked the box, `false` when they left an optional box unchecked. 

### CustomFieldAnswerCheckboxPreviousAttributes.value variant 3, 5

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. `true` when the buyer checked the box, `false` when they left an optional box unchecked. 

### CustomFieldAnswerCheckboxPreviousAttributes.value variant 4

anyOf group 2 variant 1: `true` when the buyer checked the box, `false` when they left an optional box unchecked..

- Value shape: boolean. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. `true` when the buyer checked the box, `false` when they left an optional box unchecked. 

