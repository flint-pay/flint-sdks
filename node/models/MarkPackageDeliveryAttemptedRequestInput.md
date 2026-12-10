[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## MarkPackageDeliveryAttemptedRequestInput

Request input. Response: [CompleteFulfillmentRequest](../models/CompleteFulfillmentRequest.md#completefulfillmentrequest).

Records the package action mark_delivery_attempted.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `allow_refunded_units` | Optional | boolean | Set to true to hand over units the buyer no longer paid for. Defaults to false. |
| `buyer_notification_behavior` | Optional | string | Whether to send or suppress the buyer notification for this action. Values: `"send"`, `"suppress"`. |
| `expected_version` | Optional | integer | Resource version the caller last read. Format: `uint64`. minimum: `1`. |
| `occurred_at` | Optional | string | When the carrier scan or package action occurred, as an RFC 3339 timestamp on or after the order's creation time. Format: `date-time`. minLength: `1`. Example: `"2026-08-02T16:00:00Z"`. |
| `reason_message` | Optional | string | Your internal note explaining this transition. Not included in buyer emails. minLength: `1`. maxLength: `500`. |

