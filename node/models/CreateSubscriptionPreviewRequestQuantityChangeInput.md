[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateSubscriptionPreviewRequestQuantityChangeInput

Request input. Response: [CreateSubscriptionPreviewRequestQuantityChange](../models/CreateSubscriptionPreviewRequestQuantityChange.md#createsubscriptionpreviewrequestquantitychange).

The `quantity_change` variant of `CreateSubscriptionPreviewRequest`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `billing_starts` | Required | string | Charge the prorated difference now while keeping the period and anchor. Values: `"prorated_now"`, `"next_renewal"`, `"period_end"`. |
| `expected_version` | Optional | integer | Reject the request if the subscription version has changed. Format: `uint64`. minimum: `1`. |
| `line_items` | Required | Array of [SubscriptionQuantityChangeLineItemRequestInput](../models/SubscriptionQuantityChangeLineItemRequestInput.md#subscriptionquantitychangelineitemrequestinput) | Quantities for existing subscription lines, with distinct IDs. Omitted lines keep their quantities. line_items is required. minItems: `1`. maxItems: `50`. |
| `mode` | Required | string | The kind of subscription pricing estimate to create. Values: `"quantity_change"`. |
| `subscription_id` | Required | string | The subscription whose quantities will change. minLength: `1`. pattern: `^sub_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"sub_01KEZF7C00BVRE8YDBXQB74BBM"`. |

