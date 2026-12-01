[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderCustomFieldAnswersItemDropdown

One answer to a checkout session or payment link question. `custom_field_type` determines the type of `value`.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `custom_field_type` | Required | string | The kind of field answered, which determines the type of `value`. Values: `"dropdown"`. |
| `key` | Required | string | The field's `key` when checkout started. minLength: `1`. maxLength: `243`. |
| `label` | Required | string | The question the buyer saw: the field's `label` when checkout started. minLength: `1`. maxLength: `255`. |
| `payment_link_custom_field_id` | Optional | string | Present for payment link answers. Identifies the payment link field the buyer answered, even if the link has since changed. pattern: `^plcf_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `value` | Required | (string or boolean) and string | The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. minLength: `1`. maxLength: `4096`. The option the buyer chose when checkout started. Only the last four digits of a stored card number are visible. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. minLength: `1`. maxLength: `4096`. The option the buyer chose when checkout started. Only the last four digits of a stored card number are visible. `value`: [declared alternatives](../models/OrderCustomFieldAnswersItemDropdown.md#ordercustomfieldanswersitemdropdownvalue). |

### OrderCustomFieldAnswersItemDropdown.value

### OrderCustomFieldAnswersItemDropdown.value variant 1

anyOf variant 1.

- Value shape: string. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. The option the buyer chose when checkout started. Only the last four digits of a stored card number are visible. minLength: `1`. maxLength: `4096`. minLength: `1`. maxLength: `4096`. 

### OrderCustomFieldAnswersItemDropdown.value variant 2

anyOf variant 2.

- Value shape: string and boolean. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. The option the buyer chose when checkout started. Only the last four digits of a stored card number are visible. minLength: `1`. maxLength: `4096`. 

