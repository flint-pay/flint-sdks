[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReleaseFulfillmentHoldRequestInput

For an on_hold fulfillment, releases the status hold and restores active_hold.previous_status. Otherwise, releases a refund hold for the refunded units currently assigned to the fulfillment and leaves its status unchanged. New refunds can place another hold. Use expected_version to approve the quantities you reviewed. An active payment hold must lift first. Schedules and progress timestamps are preserved and no buyer notification is sent.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `expected_version` | Optional | integer | Resource version the caller last read. Format: `uint64`. minimum: `1`. |
| `occurred_at` | Optional | string | When the action occurred, as an RFC 3339 timestamp. On complete, also records completion evidence. Use a time on or after the order's creation. Format: `date-time`. minLength: `1`. Example: `"2026-08-02T16:00:00Z"`. |
| `reason_message` | Optional | string | Your internal note explaining this transition. Not included in buyer emails. minLength: `1`. maxLength: `500`. |

