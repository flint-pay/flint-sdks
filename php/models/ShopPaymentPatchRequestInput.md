[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ShopPaymentPatchRequestInput

Changes to the shop’s checkout payment settings.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `enabled_payment_options` | Optional | Array of string | Payment options to show at checkout. For direct checkout session creation, every option must be enabled in effective checkout settings. Omit this field to use the settings list. Items values: `"card"`, `"apple_pay"`, `"google_pay"`, `"affirm"`, `"ach_debit"`. |
| `on_account_enabled` | Optional | boolean or null | Whether checkout offers approved customers the option to place an order on account without paying. Omit to leave unchanged. Send null to remove the setting. |
| `on_account_po_number_collection` | Optional | string or null | Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Omit to leave unchanged. Send null to remove the setting. Values: `"optional"`, `"required"`, `null`. |
| `payment_note` | Optional | string | A note shown to the buyer with the payment options. minLength: `1`. |

