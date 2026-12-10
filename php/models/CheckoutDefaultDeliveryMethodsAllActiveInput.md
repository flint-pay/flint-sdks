[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutDefaultDeliveryMethodsAllActiveInput

Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `delivery_method_ids` | Optional | Array of string | Required in listed mode. Each delivery method and its dependencies must be active when added. minItems: `1`. maxItems: `25`. uniqueItems: `true`. Items: minLength: `1`. pattern: `^dmet_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"dmet_01KEZF7C00YSG3X2D1TZJ36TM0"`. |
| `mode` | Required | string | Choose all_active or listed explicitly. Values: `"all_active"`. |

