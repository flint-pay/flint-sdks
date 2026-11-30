[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateNotificationContactRequestInput

The request body for: Create a notification contact.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `email` | Required | string | Address to add. Flint stores it in lowercase and refuses surrounding whitespace. minLength: `1`. maxLength: `254`. |
| `order_emails` | Optional | string | How often the address gets new-order emails once confirmed. Changes apply to new-order emails Flint has yet to send, including queued emails. This setting changes only new-order emails. Flint sends account alerts (paused payments or payouts, verification deadlines, disputes, and failed payouts), orders held for payment review, and the daily subscription shipment email to every confirmed contact whatever its value. Flint never emails test-mode orders. Default: `"each_order"`. Values: `"each_order"`, `"daily_summary"`, `"off"`. |

