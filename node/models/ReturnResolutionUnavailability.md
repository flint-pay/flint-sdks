[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnResolutionUnavailability

One resolution type the order's current payments rule out.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `reason` | Required | string | Values: `"refund_unavailable"`, `"payment_disputed"`, `"bank_debit_returned"`, `"store_credit_unavailable"`. |
| `resolution_type` | Required | string | Values: `"refund"`, `"store_credit"`. |

