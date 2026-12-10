[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutOnAccountTermsInput

Invoice terms for an eligible on-account order.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `due_date` | Required | string | The date an invoice issued now would be due, in the merchant's invoice timezone. Format: `date`. Example: `"2026-08-02"`. |
| `invoice_number` | Required | string or null | The invoice number. Null when the order has yet to be placed. |
| `invoice_public_url` | Required | string or null | The URL where the buyer can view the invoice. Null when the order has yet to be placed. Format: `uri`. Example: `"https://example.com/receipt"`. |
| `payment_term_name` | Required | string | Name of the invoice payment term that applies to this order. |
| `po_number` | Required | string or null | The PO number on the invoice this order was placed with. Null when the invoice has no PO number or the order has yet to be placed. |
| `recipient_email` | Required | string | Email address where the invoice will go. |

