[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateSubscriptionPreviewRequestQuantityChange







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `billing_starts` | Required | string | Values: `"prorated_now"`, `"next_renewal"`, `"period_end"`. |
| `expected_version` | Optional | integer | Format: `uint64`. minimum: `1`. |
| `line_items` | Required | Array of [SubscriptionQuantityChangeLineItemRequest](../models/SubscriptionQuantityChangeLineItemRequest.md#subscriptionquantitychangelineitemrequest) | minItems: `1`. maxItems: `50`. |
| `mode` | Required | string | Values: `"quantity_change"`. |
| `subscription_id` | Required | string | minLength: `1`. pattern: `^sub_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"sub_01KEZF7C00BVRE8YDBXQB74BBM"`. |

### CreateSubscriptionPreviewRequestQuantityChange variant 1: `mode` = `"quantity_change"`

anyOf CreateMeSubscriptionPreviewRequestQuantityChange: Declared schema CreateMeSubscriptionPreviewRequestQuantityChange. The `quantity_change` variant of `CreateMeSubscriptionPreviewRequest`..

- Constraints for `billing_starts`: When the quantity change is billed. Previews price only prorated_now; period_end changes are billed at the next renewal. Values: `"prorated_now"`, `"next_renewal"`, `"period_end"`.
- Constraints for `expected_version`: Reject the preview if the subscription version has changed. Send the same value to change-quantity.
- Constraints for `line_items`: The frozen adjustable subscription line and its quantity, within min_quantity and max_quantity. Omitted lines keep their quantities.
- Constraints for `mode`: The subscription change to preview. Values: `"quantity_change"`.
- Constraints for `subscription_id`: The buyer's subscription to preview a quantity change for.

### CreateSubscriptionPreviewRequestQuantityChange variant 2: `mode` = `"quantity_change"`

anyOf CreateSubscriptionPreviewRequestQuantityChange: Declared schema CreateSubscriptionPreviewRequestQuantityChange. The `quantity_change` variant of `CreateSubscriptionPreviewRequest`..

- Constraints for `billing_starts`: Charge the prorated difference now while keeping the period and anchor. Values: `"prorated_now"`, `"next_renewal"`, `"period_end"`.
- Constraints for `expected_version`: Reject the request if the subscription version has changed.
- Constraints for `line_items`: Quantities for existing subscription lines, with distinct IDs. Omitted lines keep their quantities. line_items is required.
- Constraints for `mode`: The kind of subscription pricing estimate to create. Values: `"quantity_change"`.
- Constraints for `subscription_id`: The subscription whose quantities will change.

