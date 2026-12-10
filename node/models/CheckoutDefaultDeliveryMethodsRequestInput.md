[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutDefaultDeliveryMethodsRequestInput

Request input. Response: [CheckoutDefaultDeliveryMethods](../models/CheckoutDefaultDeliveryMethods.md#checkoutdefaultdeliverymethods).

Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged.





Field definitions: [shared fields](CheckoutDefaultDeliveryMethods.md#checkoutdefaultdeliverymethods).

### CheckoutDefaultDeliveryMethodsRequestInput variant 1: `mode` = `"all_active"`

oneOf with mode: "all_active": Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged..

- Condition: not (present(`delivery_method_ids`)).
- Optional: `delivery_method_ids`.
- Constraints for `mode`: Values: `"all_active"`.

### CheckoutDefaultDeliveryMethodsRequestInput variant 2: `mode` = `"listed"`

oneOf with mode: "listed": Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged..

- Required: `delivery_method_ids`.
- Constraints for `mode`: Values: `"listed"`.

