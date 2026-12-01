[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PaymentLinkPaymentConfigInput

Request input. Response: [CheckoutPaymentConfig](../models/CheckoutPaymentConfig.md#checkoutpaymentconfig).

Payment settings on a payment link: the enabled payment options and a note shown with payment.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `enabled_payment_options` | Optional | Array of string | Payment options for this payment link. Checkout offers only the options that are also enabled in settings.checkout.enabled_payment_options; omit the list to use that setting. Items values: `"card"`, `"apple_pay"`, `"google_pay"`, `"affirm"`, `"ach_debit"`. |
| `on_account_enabled` | Optional | boolean | Whether checkout offers approved customers the option to place an order on account without paying. Flint rejects enabling on-account checkout on donation links, event links, and links with a subscription plan. Omit to leave the option off. |
| `on_account_po_number_collection` | Optional | string | Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Flint rejects enabling on-account checkout on donation links, event links, and links with a subscription plan. Omit to make the PO number optional. Values: `"optional"`, `"required"`. |
| `payment_note` | Optional | string | A note shown to the buyer with the payment options. minLength: `1`. maxLength: `500`. |

