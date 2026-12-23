[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## SubscriptionStatusCountsInput

Counts of current subscriptions by status, across currencies.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `active_count` | Required | integer | Current subscriptions with status active, across currencies, including those scheduled to cancel or on a billing hold. Matches GET /v1/subscriptions?status=active. Format: `int64`. |
| `billing_hold_count` | Required | integer | Subset of active_count: active subscriptions across currencies with a billing_hold, including those scheduled to cancel. A subscription can be in both this and canceling_count. Not added to the status counts. Format: `int64`. |
| `canceled_count` | Required | integer | Current subscriptions with this status, across currencies. Selected by current subscription status, independent of the requested half-open period. Format: `int64`. |
| `canceling_count` | Required | integer | Subset of active_count plus trialing_count: active or trialing subscriptions across currencies that are scheduled to cancel at the end of their current period (cancel_at_period_end). Not added to the status counts. Format: `int64`. |
| `incomplete_count` | Required | integer | Current subscriptions with this status, across currencies. Selected by current subscription status, independent of the requested half-open period. Format: `int64`. |
| `past_due_count` | Required | integer | Current subscriptions with this status, across currencies. Selected by current subscription status, independent of the requested half-open period. Format: `int64`. |
| `paused_count` | Required | integer | Current subscriptions with this status, across currencies. Selected by current subscription status, independent of the requested half-open period. Format: `int64`. |
| `scheduled_count` | Required | integer | Current subscriptions with this status, across currencies. Selected by current subscription status, independent of the requested half-open period. Format: `int64`. |
| `trialing_count` | Required | integer | Current subscriptions with status trialing, across currencies, including those scheduled to cancel. Matches GET /v1/subscriptions?status=trialing. Format: `int64`. |

