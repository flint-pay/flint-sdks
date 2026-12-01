[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CustomFieldPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `custom_field_type` | Optional | string or null | What kind of answer the question collects. Values: `"text"`, `"dropdown"`, `"checkbox"`, `"textarea"`. `custom_field_type`: [declared alternatives](../models/CustomFieldPreviousAttributesInput.md#customfieldpreviousattributesinputcustom_field_type). |
| `key` | Optional | string or null | Unique custom field key, without leading or trailing whitespace. Each answer records it as `custom_field_answers[].key`. `key`: [declared alternatives](../models/CustomFieldPreviousAttributesInput.md#customfieldpreviousattributesinputkey). |
| `label` | Optional | string or null | The question the buyer sees. `label`: [declared alternatives](../models/CustomFieldPreviousAttributesInput.md#customfieldpreviousattributesinputlabel). |
| `max_length` | Optional | integer or null | Maximum answer length for text and textarea fields, counted in Unicode code points. Defaults to 255 for text and 1000 for textarea when omitted. `max_length`: [declared alternatives](../models/CustomFieldPreviousAttributesInput.md#customfieldpreviousattributesinputmax_length). |
| `options` | Optional | Array of string or null | Dropdown choices. Dropdown fields require at least one option. Options must not have leading or trailing whitespace. `options`: [declared alternatives](../models/CustomFieldPreviousAttributesInput.md#customfieldpreviousattributesinputoptions). |
| `placeholder` | Optional | string or null | Hint shown inside the answer input. `placeholder`: [declared alternatives](../models/CustomFieldPreviousAttributesInput.md#customfieldpreviousattributesinputplaceholder). |
| `required` | Optional | boolean or null | Whether the buyer must answer before paying. A required checkbox must be checked. `required`: [declared alternatives](../models/CustomFieldPreviousAttributesInput.md#customfieldpreviousattributesinputrequired). |

### CustomFieldPreviousAttributesInput.custom_field_type

### CustomFieldPreviousAttributesInput.custom_field_type variant 1

anyOf variant 1: What kind of answer the question collects..

- Value shape: string. What kind of answer the question collects. Values: `"text"`, `"dropdown"`, `"checkbox"`, `"textarea"`.

### CustomFieldPreviousAttributesInput.custom_field_type variant 2

anyOf variant 2.

- Value shape: null. What kind of answer the question collects. 

### CustomFieldPreviousAttributesInput.key

### CustomFieldPreviousAttributesInput.key variant 1

anyOf variant 1: Unique custom field key, without leading or trailing whitespace. Each answer records it as `custom_field_answers[].key`..

- Value shape: string. Unique custom field key, without leading or trailing whitespace. Each answer records it as `custom_field_answers[].key`. Unique custom field key, without leading or trailing whitespace. Each answer records it as `custom_field_answers[].key`. minLength: `1`. maxLength: `243`. 

### CustomFieldPreviousAttributesInput.key variant 2

anyOf variant 2.

- Value shape: null. Unique custom field key, without leading or trailing whitespace. Each answer records it as `custom_field_answers[].key`. 

### CustomFieldPreviousAttributesInput.label

### CustomFieldPreviousAttributesInput.label variant 1

anyOf variant 1: The question the buyer sees..

- Value shape: string. The question the buyer sees. The question the buyer sees. minLength: `1`. maxLength: `255`. 

### CustomFieldPreviousAttributesInput.label variant 2

anyOf variant 2.

- Value shape: null. The question the buyer sees. 

### CustomFieldPreviousAttributesInput.max_length

### CustomFieldPreviousAttributesInput.max_length variant 1

anyOf variant 1: Maximum answer length for text and textarea fields, counted in Unicode code points. Defaults to 255 for text and 1000 for textarea when omitted..

- Value shape: integer. Maximum answer length for text and textarea fields, counted in Unicode code points. Defaults to 255 for text and 1000 for textarea when omitted. Maximum answer length for text and textarea fields, counted in Unicode code points. Defaults to 255 for text and 1000 for textarea when omitted. Format: `int32`. minimum: `1`. maximum: `4096`. 

### CustomFieldPreviousAttributesInput.max_length variant 2

anyOf variant 2.

- Value shape: null. Maximum answer length for text and textarea fields, counted in Unicode code points. Defaults to 255 for text and 1000 for textarea when omitted. 

### CustomFieldPreviousAttributesInput.options

### CustomFieldPreviousAttributesInput.options variant 1

anyOf variant 1: Dropdown choices. Dropdown fields require at least one option. Options must not have leading or trailing whitespace..

- Value shape: Array of string. Dropdown choices. Dropdown fields require at least one option. Options must not have leading or trailing whitespace. Items: minLength: `1`. maxLength: `4096`. 

### CustomFieldPreviousAttributesInput.options variant 2

anyOf variant 2.

- Value shape: null. Dropdown choices. Dropdown fields require at least one option. Options must not have leading or trailing whitespace. 

### CustomFieldPreviousAttributesInput.placeholder

### CustomFieldPreviousAttributesInput.placeholder variant 1

anyOf variant 1: Hint shown inside the answer input..

- Value shape: string. Hint shown inside the answer input. Hint shown inside the answer input. maxLength: `500`. 

### CustomFieldPreviousAttributesInput.placeholder variant 2

anyOf variant 2.

- Value shape: null. Hint shown inside the answer input. 

### CustomFieldPreviousAttributesInput.required

### CustomFieldPreviousAttributesInput.required variant 1

anyOf variant 1: Whether the buyer must answer before paying. A required checkbox must be checked..

- Value shape: boolean. Whether the buyer must answer before paying. A required checkbox must be checked. Whether the buyer must answer before paying. A required checkbox must be checked. Default: `false`. 

### CustomFieldPreviousAttributesInput.required variant 2

anyOf variant 2.

- Value shape: null. Whether the buyer must answer before paying. A required checkbox must be checked. 

