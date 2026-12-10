[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## UpdateCheckoutSessionRequestInput

The request body for: Update checkout session.

minProperties: `1`.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `buyer_contact` | Optional | [CheckoutSessionBuyerContactRequestInput](../models/CheckoutSessionBuyerContactRequestInput.md#checkoutsessionbuyercontactrequestinput) | Checkout session credentials only. Saves the buyer’s contact and marketing choice while the session is open. Omitted fields are unchanged. Send null to clear email, phone, or company_name. A merchant credential that sends buyer_contact fails with `INVALID_REQUEST` and a `NOT_ALLOWED` detail on `buyer_contact`. Contact details and marketing choice the buyer saves during checkout. Send at least one field. Omitted fields are unchanged. Send null to clear email, phone, or company_name. minProperties: `1`. |
| `custom_field_values` | Optional | Map of (string or null) | Merged by key. Send a non-empty string to save an answer or null to remove that key. Checkbox answers are exactly true or false as strings. An empty object leaves all answers unchanged. Text answers must be one line without line breaks or control characters. Text and textarea answers cannot contain Unicode bidirectional embedding, override, or isolate characters. Text and textarea answers containing card numbers return INVALID_REQUEST. Only the session’s own checkout credential can save answers, while the session is open and no payment is in progress. Map values: minLength: `1`. maxLength: `4096`. |
| `expected_version` | Optional | integer | Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with the current version. Retrieve the resource and rebuild the request before retrying. Format: `uint64`. minimum: `1`. |
| `external_reference_id` | Optional | string or null | Caller-owned identifier for this resource in an external system. Omit to leave unchanged; send null to clear. minLength: `1`. maxLength: `255`. Example: `"warehouse-1842"`. |
| `metadata` | Optional | [MetadataPatchRequestInput](../models/MetadataPatchRequestInput.md#metadatapatchrequestinput) or null | Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. |
| `subscription_terms` | Optional | [CheckoutSubscriptionTermsRequestInput](../models/CheckoutSubscriptionTermsRequestInput.md#checkoutsubscriptiontermsrequestinput) | Subscription plan sessions only. The billing interval and line quantities the buyer chose from the frozen subscription_terms, and the gift recipient when subscription_terms.gifts_enabled is true. Send billing_interval and billing_interval_count together. Accepted from your API key or the checkout credential. Subscription choices for a checkout session: billing interval, interval count, line quantities, and gift recipient. |
| `timezone` | Optional | string | Checkout credentials only. A valid IANA timezone, such as America/Toronto, used for Flint-sent receipts. Omission keeps the previous observation; null is invalid. minLength: `1`. maxLength: `64`. |

