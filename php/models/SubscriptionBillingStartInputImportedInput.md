[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## SubscriptionBillingStartInputImportedInput

The `imported` variant of `SubscriptionBillingStartInput`.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `completed_cycles` | Optional | integer | Billing cycles already charged on the previous billing system, including the current imported period. Defaults to 1 and must be at least 1. The subscription starts with this completed_cycles count; its next renewal has subscription_cycle one higher. minimum: `1`. Default: `1`. |
| `period_end_at` | Optional | string | When the paid period ends on the previous system. Must be in the future. Send this when you know the next charge time. Otherwise, Flint adds one billing interval to period_started_at, using the store time zone for monthly and yearly intervals. Format: `date-time`. minLength: `1`. Example: `"2026-08-02T16:00:00Z"`. |
| `period_ends_at` | Optional | string | When the paid period ends on the previous system. Must be in the future. Send this when you know the next charge time. Otherwise, Flint adds one billing interval to period_started_at, using the store time zone for monthly and yearly intervals. Format: `date-time`. minLength: `1`. Example: `"2026-08-02T16:00:00Z"`. |
| `period_started_at` | Required | string | Start of the already-running billing period being imported. Format: `date-time`. minLength: `1`. Example: `"2026-08-02T16:00:00Z"`. |
| `type` | Required | string | Continues a billing period already paid for on another system. Values: `"imported"`. |

