[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PaymentLinkPaymentPatchRequestInput

Changes to a payment link's payment settings. Send null on the payment note to clear it.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `enabled_payment_options` | Optional | Array of string | Payment options for this payment link. Checkout offers only the options that are also enabled in settings.checkout.enabled_payment_options; omit the list to use that setting. Items values: `"card"`, `"apple_pay"`, `"google_pay"`, `"affirm"`, `"ach_debit"`. |
| `on_account_enabled` | Optional | boolean or null | Whether checkout offers approved customers the option to place an order on account without paying. Flint rejects enabling on-account checkout on donation links, event links, and links with a subscription plan. Omit to leave unchanged. Send null to remove the setting. |
| `on_account_po_number_collection` | Optional | string or null | Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Flint rejects enabling on-account checkout on donation links, event links, and links with a subscription plan. Omit to leave unchanged. Send null to remove the setting. Values: `"optional"`, `"required"`, `null`. |
| `payment_note` | Optional | string or null | Send null to clear it. minLength: `1`. maxLength: `500`. |

