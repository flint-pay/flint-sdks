[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## DispatchFulfillmentRequestInput

Request input. Response: [CompleteFulfillmentRequest](../models/CompleteFulfillmentRequest.md#completefulfillmentrequest).

Records that a shipment or local delivery fulfillment has left for its destination.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `allow_refunded_units` | Optional | boolean | Set to true to hand over units the buyer no longer paid for. Defaults to false. |
| `buyer_notification_behavior` | Optional | string | Whether to send or suppress the buyer notification for this action. Values: `"send"`, `"suppress"`. |
| `expected_version` | Optional | integer | Resource version the caller last read. Format: `uint64`. minimum: `1`. |
| `occurred_at` | Optional | string | When the action occurred, as an RFC 3339 timestamp. On complete, also records completion evidence. Use a time on or after the order's creation. Format: `date-time`. minLength: `1`. Example: `"2026-08-02T16:00:00Z"`. |
| `reason_message` | Optional | string | Your internal note explaining this transition. Not included in buyer emails. minLength: `1`. maxLength: `500`. |

