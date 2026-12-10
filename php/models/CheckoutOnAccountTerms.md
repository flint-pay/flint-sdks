[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutOnAccountTerms

Invoice terms for an eligible on-account order.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `due_date` | Required | string | The date an invoice issued now would be due, in the merchant's invoice timezone. Format: `date`. |
| `invoice_number` | Required | string or null | The invoice number. Null when the order has yet to be placed. |
| `invoice_public_url` | Required | string or null | The URL where the buyer can view the invoice. Null when the order has yet to be placed. Format: `uri`. |
| `payment_term_name` | Required | string | Name of the invoice payment term that applies to this order. |
| `po_number` | Required | string or null | The PO number on the invoice this order was placed with. Null when the invoice has no PO number or the order has yet to be placed. |
| `recipient_email` | Required | string | Email address where the invoice will go. |

