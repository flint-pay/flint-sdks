[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutPaymentConfigRequestInput

Request input. Response: [CheckoutPaymentConfig](../models/CheckoutPaymentConfig.md#checkoutpaymentconfig).

Payment settings you supply when creating a checkout session: the enabled payment options and a note shown with payment.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `enabled_payment_options` | Optional | Array of string | Payment options to show at checkout. For direct checkout session creation, every option must be enabled in effective checkout settings. Omit this field to use the settings list. Items values: `"card"`, `"apple_pay"`, `"google_pay"`, `"affirm"`, `"ach_debit"`. |
| `on_account_enabled` | Optional | boolean | Whether checkout offers approved customers the option to place an order on account without paying. Omit to leave the option off. |
| `on_account_po_number_collection` | Optional | string | Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Omit to make the PO number optional. Values: `"optional"`, `"required"`. |
| `payment_note` | Optional | string | A note shown to the buyer with the payment options. minLength: `1`. |

