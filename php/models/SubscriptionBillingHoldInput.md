[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## SubscriptionBillingHoldInput

Why subscription billing is delayed, with the time Flint first detected it. A billing hold does not mean the card was declined.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `detected_at` | Optional | string | When Flint first detected this billing hold. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `reason` | Required | string | Why subscription billing cannot proceed. Treat unrecognized values as other. Values: [7 declared values](#subscriptionbillingholdinput-reason-values). |
| `retry_at` | Optional | string | When Flint next plans to retry a temporary billing issue, when scheduled. This is not a card decline retry. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `started_at` | Optional | string | When Flint first detected this billing hold. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |

#### SubscriptionBillingHoldInput reason values

- `"configuration"`
- `"retrying"`
- `"platform_review"`
- `"flint_restriction"`
- `"payment_account_disconnected"`
- `"automatic_tax_destination_unsupported"`
- `"other"`

