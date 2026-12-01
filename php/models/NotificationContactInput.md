[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## NotificationContactInput

An email address that receives the merchant's notifications once confirmed. Contacts are shared across live mode and every sandbox.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `confirmed_at` | Required | string or null | When the address was confirmed. Null when the recipient has yet to confirm. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `created_at` | Required | string | When Flint added the contact. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `email` | Required | string | The lowercase address. To change it, delete this contact and create another. |
| `expires_at` | Required | string or null | When a pending contact's confirmation link stops working and Flint deletes the contact. Sending a new confirmation moves this time. Null when the contact is confirmed or deleted. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `notification_contact_id` | Required | string | Flint notification contact ID. Example: `"ntc_01KEZF7C005MC9B0Y6NM7HZDYE"`. |
| `order_emails` | Required | string | How often the address gets new-order emails once confirmed. Changes apply to new-order emails Flint has yet to send, including queued emails. This setting changes only new-order emails. Flint sends account alerts (paused payments or payouts, verification deadlines, disputes, and failed payouts), orders held for payment review, and the daily subscription shipment email to every confirmed contact whatever its value. Flint never emails test-mode orders. Values: `"each_order"`, `"daily_summary"`, `"off"`. |
| `status` | Required | string | Whether the recipient has confirmed the address or Flint has deleted the contact. Values: `"pending"`, `"confirmed"`, `"deleted"`. |

