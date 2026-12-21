[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## SubscriptionBillingHoldPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `detected_at` | Optional | string or null | When Flint first detected this billing hold. `detected_at`: [declared alternatives](../models/SubscriptionBillingHoldPreviousAttributes.md#subscriptionbillingholdpreviousattributesdetected_at). |
| `reason` | Optional | string or null | Why subscription billing cannot proceed. Treat unrecognized values as other. Values: [7 declared values](#subscriptionbillingholdpreviousattributes-reason-values). `reason`: [declared alternatives](../models/SubscriptionBillingHoldPreviousAttributes.md#subscriptionbillingholdpreviousattributesreason). |
| `retry_at` | Optional | string or null | When Flint next plans to retry a temporary billing issue, when scheduled. This is not a card decline retry. `retry_at`: [declared alternatives](../models/SubscriptionBillingHoldPreviousAttributes.md#subscriptionbillingholdpreviousattributesretry_at). |
| `started_at` | Optional | string or null | When Flint first detected this billing hold. `started_at`: [declared alternatives](../models/SubscriptionBillingHoldPreviousAttributes.md#subscriptionbillingholdpreviousattributesdetected_at). |

#### SubscriptionBillingHoldPreviousAttributes reason values

- `"configuration"`
- `"retrying"`
- `"platform_review"`
- `"flint_restriction"`
- `"payment_account_disconnected"`
- `"automatic_tax_destination_unsupported"`
- `"other"`

### SubscriptionBillingHoldPreviousAttributes.detected_at

### SubscriptionBillingHoldPreviousAttributes.detected_at variant 1

anyOf variant 1: When Flint first detected this billing hold..

- Value shape: string. When Flint first detected this billing hold. When Flint first detected this billing hold. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### SubscriptionBillingHoldPreviousAttributes.detected_at variant 2

anyOf variant 2.

- Value shape: null. When Flint first detected this billing hold. 

### SubscriptionBillingHoldPreviousAttributes.reason

### SubscriptionBillingHoldPreviousAttributes.reason variant 1

anyOf variant 1: Why subscription billing cannot proceed. Treat unrecognized values as other..

- Value shape: string. Why subscription billing cannot proceed. Treat unrecognized values as other. Values: `"configuration"`, `"retrying"`, `"platform_review"`, `"flint_restriction"`, `"payment_account_disconnected"`, `"automatic_tax_destination_unsupported"`, `"other"`.

### SubscriptionBillingHoldPreviousAttributes.reason variant 2

anyOf variant 2.

- Value shape: null. Why subscription billing cannot proceed. Treat unrecognized values as other. 

### SubscriptionBillingHoldPreviousAttributes.retry_at

### SubscriptionBillingHoldPreviousAttributes.retry_at variant 1

anyOf variant 1: When Flint next plans to retry a temporary billing issue, when scheduled. This is not a card decline retry..

- Value shape: string. When Flint next plans to retry a temporary billing issue, when scheduled. This is not a card decline retry. When Flint next plans to retry a temporary billing issue, when scheduled. This is not a card decline retry. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### SubscriptionBillingHoldPreviousAttributes.retry_at variant 2

anyOf variant 2.

- Value shape: null. When Flint next plans to retry a temporary billing issue, when scheduled. This is not a card decline retry. 

### SubscriptionBillingHoldPreviousAttributes.started_at

Declared alternatives: [SubscriptionBillingHoldPreviousAttributes.detected_at](../models/SubscriptionBillingHoldPreviousAttributes.md#subscriptionbillingholdpreviousattributesdetected_at).

