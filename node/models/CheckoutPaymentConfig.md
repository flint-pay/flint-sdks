[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutPaymentConfig







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `enabled_payment_options` | Optional | Array of string | Items values: `"card"`, `"apple_pay"`, `"google_pay"`, `"affirm"`, `"ach_debit"`. |
| `on_account_enabled` | Optional | boolean |  |
| `on_account_po_number_collection` | Optional | string | Values: `"optional"`, `"required"`. |
| `payment_note` | Optional | string | A note shown to the buyer with the payment options. |

### CheckoutPaymentConfig variant 1

anyOf variant 1: Declared schema CheckoutPaymentConfig. Payment settings for a checkout: the enabled payment options and a note shown with payment..

- Constraints for `enabled_payment_options`: Payment options to show at checkout. For direct checkout session creation, every option must be enabled in effective checkout settings. Omit this field to use the settings list. Items values: `"card"`, `"apple_pay"`, `"google_pay"`, `"affirm"`, `"ach_debit"`.
- Constraints for `on_account_enabled`: Whether checkout offers approved customers the option to place an order on account without paying. Omit to leave the option off.
- Constraints for `on_account_po_number_collection`: Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Omit to make the PO number optional. Values: `"optional"`, `"required"`.

### CheckoutPaymentConfig variant 2

anyOf variant 2: Declared schema CheckoutPaymentConfigRequest. Payment settings you supply when creating a checkout session: the enabled payment options and a note shown with payment..

- Constraints for `enabled_payment_options`: Payment options to show at checkout. For direct checkout session creation, every option must be enabled in effective checkout settings. Omit this field to use the settings list. Items values: `"card"`, `"apple_pay"`, `"google_pay"`, `"affirm"`, `"ach_debit"`.
- Constraints for `on_account_enabled`: Whether checkout offers approved customers the option to place an order on account without paying. Omit to leave the option off.
- Constraints for `on_account_po_number_collection`: Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Omit to make the PO number optional. Values: `"optional"`, `"required"`.
- Constraints for `payment_note`: minLength: `1`.

### CheckoutPaymentConfig variant 3

anyOf variant 3: Declared schema PaymentLinkPaymentConfig. Payment settings on a payment link: the enabled payment options and a note shown with payment..

- Constraints for `enabled_payment_options`: Payment options for this payment link. Checkout offers only the options that are also enabled in settings.checkout.enabled_payment_options; omit the list to use that setting. Items values: `"card"`, `"apple_pay"`, `"google_pay"`, `"affirm"`, `"ach_debit"`.
- Constraints for `on_account_enabled`: Whether checkout offers approved customers the option to place an order on account without paying. Flint rejects enabling on-account checkout on donation links, event links, and links with a subscription plan. Omit to leave the option off.
- Constraints for `on_account_po_number_collection`: Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Flint rejects enabling on-account checkout on donation links, event links, and links with a subscription plan. Omit to make the PO number optional. Values: `"optional"`, `"required"`.
- Constraints for `payment_note`: minLength: `1`. maxLength: `500`.

