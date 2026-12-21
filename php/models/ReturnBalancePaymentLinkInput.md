[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnBalancePaymentLinkInput

A hosted link to collect the current balance on a guest exchange.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `expires_at` | Required | string | When the link expires. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `url` | Optional | string | The hosted exchange payment link to share with the buyer. Omitted when another credential replays the request. Format: `uri`. Example: `"https://example.com/receipt"`. |

