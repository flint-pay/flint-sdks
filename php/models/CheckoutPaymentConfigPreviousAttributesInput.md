[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutPaymentConfigPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `enabled_payment_options` | Optional | Array of string or null | Payment options to show at checkout. For direct checkout session creation, every option must be enabled in effective checkout settings. Omit this field to use the settings list. Items values: `"card"`, `"apple_pay"`, `"google_pay"`, `"affirm"`, `"ach_debit"`. `enabled_payment_options`: [declared alternatives](../models/CheckoutPaymentConfigPreviousAttributesInput.md#checkoutpaymentconfigpreviousattributesinputenabled_payment_options). |
| `on_account_enabled` | Optional | boolean or null | Whether checkout offers approved customers the option to place an order on account without paying. Omit to leave the option off. `on_account_enabled`: [declared alternatives](../models/CheckoutPaymentConfigPreviousAttributesInput.md#checkoutpaymentconfigpreviousattributesinputon_account_enabled). |
| `on_account_po_number_collection` | Optional | string or null | Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Omit to make the PO number optional. Values: `"optional"`, `"required"`. `on_account_po_number_collection`: [declared alternatives](../models/CheckoutPaymentConfigPreviousAttributesInput.md#checkoutpaymentconfigpreviousattributesinputon_account_po_number_collection). |
| `payment_note` | Optional | string or null | A note shown to the buyer with the payment options. `payment_note`: [declared alternatives](../models/CheckoutPaymentConfigPreviousAttributesInput.md#checkoutpaymentconfigpreviousattributesinputpayment_note). |

### CheckoutPaymentConfigPreviousAttributesInput.enabled_payment_options

### CheckoutPaymentConfigPreviousAttributesInput.enabled_payment_options variant 1

anyOf variant 1: Payment options to show at checkout. For direct checkout session creation, every option must be enabled in effective checkout settings. Omit this field to use the settings list..

- Value shape: Array of string. Payment options to show at checkout. For direct checkout session creation, every option must be enabled in effective checkout settings. Omit this field to use the settings list. Items values: `"card"`, `"apple_pay"`, `"google_pay"`, `"affirm"`, `"ach_debit"`.

### CheckoutPaymentConfigPreviousAttributesInput.enabled_payment_options variant 2

anyOf variant 2.

- Value shape: null. Payment options to show at checkout. For direct checkout session creation, every option must be enabled in effective checkout settings. Omit this field to use the settings list. 

### CheckoutPaymentConfigPreviousAttributesInput.on_account_enabled

### CheckoutPaymentConfigPreviousAttributesInput.on_account_enabled variant 1

anyOf variant 1: Whether checkout offers approved customers the option to place an order on account without paying. Omit to leave the option off..

- Value shape: boolean. Whether checkout offers approved customers the option to place an order on account without paying. Omit to leave the option off. 

### CheckoutPaymentConfigPreviousAttributesInput.on_account_enabled variant 2

anyOf variant 2.

- Value shape: null. Whether checkout offers approved customers the option to place an order on account without paying. Omit to leave the option off. 

### CheckoutPaymentConfigPreviousAttributesInput.on_account_po_number_collection

### CheckoutPaymentConfigPreviousAttributesInput.on_account_po_number_collection variant 1

anyOf variant 1: Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Omit to make the PO number optional..

- Value shape: string. Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Omit to make the PO number optional. Values: `"optional"`, `"required"`.

### CheckoutPaymentConfigPreviousAttributesInput.on_account_po_number_collection variant 2

anyOf variant 2.

- Value shape: null. Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Omit to make the PO number optional. 

### CheckoutPaymentConfigPreviousAttributesInput.payment_note

### CheckoutPaymentConfigPreviousAttributesInput.payment_note variant 1

anyOf variant 1: A note shown to the buyer with the payment options..

- Value shape: string. A note shown to the buyer with the payment options. 

### CheckoutPaymentConfigPreviousAttributesInput.payment_note variant 2

anyOf variant 2.

- Value shape: null. A note shown to the buyer with the payment options. 

