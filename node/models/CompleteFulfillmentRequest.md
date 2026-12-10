[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CompleteFulfillmentRequest







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `allow_refunded_units` | Optional | boolean | Set to true to hand over units the buyer no longer paid for. Defaults to false. |
| `buyer_notification_behavior` | Optional | string | Whether to send or suppress the buyer notification for this action. Values: `"send"`, `"suppress"`. |
| `expected_version` | Optional | integer | Resource version the caller last read. Format: `uint64`. minimum: `1`. |
| `occurred_at` | Optional | string | Format: `date-time`. minLength: `1`. Example: `"2026-08-02T16:00:00Z"`. |
| `reason_message` | Optional | string | Your internal note explaining this transition. Not included in buyer emails. minLength: `1`. maxLength: `500`. |

### CompleteFulfillmentRequest variant 1

anyOf CompleteFulfillmentRequest: Declared schema CompleteFulfillmentRequest. Completes the fulfillment and records its completion time..

- Constraints for `occurred_at`: When the action occurred, as an RFC 3339 timestamp. On complete, also records completion evidence. Use a time on or after the order's creation.

### CompleteFulfillmentRequest variant 2

anyOf DispatchFulfillmentRequest: Declared schema DispatchFulfillmentRequest. Records that a shipment or local delivery fulfillment has left for its destination..

- Constraints for `occurred_at`: When the action occurred, as an RFC 3339 timestamp. On complete, also records completion evidence. Use a time on or after the order's creation.

### CompleteFulfillmentRequest variant 3

anyOf MarkPackageDeliveredRequest: Declared schema MarkPackageDeliveredRequest. Records the package action mark_delivered..

- Constraints for `occurred_at`: When the carrier scan or package action occurred, as an RFC 3339 timestamp on or after the order's creation time.

### CompleteFulfillmentRequest variant 4

anyOf MarkPackageDeliveryAttemptedRequest: Declared schema MarkPackageDeliveryAttemptedRequest. Records the package action mark_delivery_attempted..

- Constraints for `occurred_at`: When the carrier scan or package action occurred, as an RFC 3339 timestamp on or after the order's creation time.

### CompleteFulfillmentRequest variant 5

anyOf MarkPackageReturnedRequest: Declared schema MarkPackageReturnedRequest. Records the package action mark_returned..

- Constraints for `occurred_at`: When the carrier scan or package action occurred, as an RFC 3339 timestamp on or after the order's creation time.

