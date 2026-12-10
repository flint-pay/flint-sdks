[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutDefaultDeliveryMethods







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `delivery_method_ids` | Conditional | Array of string | Required in listed mode. Each delivery method and its dependencies must be active when added. minItems: `1`. maxItems: `25`. uniqueItems: `true`. Items: minLength: `1`. pattern: `^dmet_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"dmet_01KEZF7C00YSG3X2D1TZJ36TM0"`. |
| `mode` | Required | string | Choose all_active or listed explicitly. Values: `"all_active"`, `"listed"`. |

### CheckoutDefaultDeliveryMethods variant 1: `mode` = `"all_active"`

anyOf variant 1: Declared schema CheckoutDefaultDeliveryMethods. Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged.; oneOf with mode: "all_active": Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged..

- Condition: not (present(`delivery_method_ids`)).
- Optional: `delivery_method_ids`.
- Constraints for `mode`: Values: `"all_active"`.

### CheckoutDefaultDeliveryMethods variant 2: `mode` = `"listed"`

anyOf variant 1: Declared schema CheckoutDefaultDeliveryMethods. Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged.; oneOf with mode: "listed": Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged..

- Required: `delivery_method_ids`.
- Constraints for `mode`: Values: `"listed"`.

### CheckoutDefaultDeliveryMethods variant 3: `mode` = `"all_active"`

anyOf variant 2: Declared schema CheckoutDefaultDeliveryMethodsRequest. Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged.; oneOf with mode: "all_active": Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged..

- Condition: not (present(`delivery_method_ids`)).
- Optional: `delivery_method_ids`.
- Constraints for `mode`: Values: `"all_active"`.

### CheckoutDefaultDeliveryMethods variant 4: `mode` = `"listed"`

anyOf variant 2: Declared schema CheckoutDefaultDeliveryMethodsRequest. Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged.; oneOf with mode: "listed": Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged..

- Required: `delivery_method_ids`.
- Constraints for `mode`: Values: `"listed"`.

