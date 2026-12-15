[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnBalancePaymentLink

A hosted link to collect the current balance on a guest exchange.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `expires_at` | Required | string | When the link expires. Format: `date-time`. |
| `url` | Required | string | The hosted exchange payment link to share with the buyer. Format: `uri`. |

