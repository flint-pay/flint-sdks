[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## SubscriptionBillingHoldInput

Why subscription billing is delayed, and since when. A billing hold does not mean the card was declined. When Flint will retry on its own, the time is in the subscription's next_retry_at.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `reason` | Required | string | Why subscription billing cannot proceed. Treat unrecognized values as other. Values: `"configuration"`, `"platform_review"`, `"flint_restriction"`, `"payment_account_disconnected"`, `"automatic_tax_destination_unsupported"`, `"other"`. |
| `started_at` | Required | string | When this billing hold started. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |

