[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnBalancePaymentLink







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `expires_at` | Required | string | Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `url` | Required | string |  |

### ReturnBalancePaymentLink variant 1

anyOf variant 1: Declared schema PartnerAppMerchantActionRouting. The destination merchant emails keep using while a move to another registrable domain is pending..

- Constraints for `expires_at`: When routing switches to the current merchant_action_url.
- Constraints for `url`: The previous merchant action URL that Flint's merchant emails still use, and whose host code emails still show. While the app had no merchant action URL before the change, this is Flint's own page.

### ReturnBalancePaymentLink variant 2

anyOf variant 2: Declared schema ReturnBalancePaymentLink. A hosted link to collect the current balance on a guest exchange..

- Constraints for `expires_at`: When the link expires.
- Constraints for `url`: The hosted exchange payment link to share with the buyer. Format: `uri`. Example: `"https://example.com/receipt"`.

