[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CustomFieldRequestInput

A question for the buyer during checkout. The key identifies the answer and the array determines display order.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `custom_field_type` | Required | string | What kind of answer the question collects. Values: `"text"`, `"dropdown"`, `"checkbox"`, `"textarea"`. |
| `key` | Required | string | Unique custom field key, without leading or trailing whitespace. Each answer records it as `custom_field_answers[].key`. minLength: `1`. maxLength: `243`. |
| `label` | Required | string | The question the buyer sees. minLength: `1`. maxLength: `255`. |
| `max_length` | Optional | integer | Maximum answer length for text and textarea fields, counted in Unicode code points. Defaults to 255 for text and 1000 for textarea when omitted. Format: `int32`. minimum: `1`. maximum: `4096`. |
| `options` | Optional | Array of string | Dropdown choices. Dropdown fields require at least one option. Options must not have leading or trailing whitespace. Items: minLength: `1`. maxLength: `4096`. |
| `placeholder` | Optional | string | Hint shown inside the answer input. minLength: `1`. maxLength: `500`. |
| `required` | Optional | boolean | Whether the buyer must answer before paying. A required checkbox must be checked. Default: `false`. |

