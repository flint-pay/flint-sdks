[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## SubscriptionCounts

Delivery usage counts by stored status. active includes subscriptions scheduled to cancel or on a billing hold.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `active` | Required | integer | Number of subscriptions with the stored status `active`, including those scheduled to cancel or on a billing hold. Format: `int64`. |
| `past_due` | Required | integer | Number of counted subscriptions with status `past_due`. Format: `int64`. |
| `paused` | Required | integer | Number of counted subscriptions with status `paused`. Format: `int64`. |

