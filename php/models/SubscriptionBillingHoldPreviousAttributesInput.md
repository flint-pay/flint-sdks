[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## SubscriptionBillingHoldPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `reason` | Optional | string or null | Why subscription billing cannot proceed. Treat unrecognized values as other. Values: `"configuration"`, `"platform_review"`, `"flint_restriction"`, `"payment_account_disconnected"`, `"automatic_tax_destination_unsupported"`, `"other"`. `reason`: [declared alternatives](../models/SubscriptionBillingHoldPreviousAttributesInput.md#subscriptionbillingholdpreviousattributesinputreason). |
| `started_at` | Optional | string or null | When this billing hold started. `started_at`: [declared alternatives](../models/SubscriptionBillingHoldPreviousAttributesInput.md#subscriptionbillingholdpreviousattributesinputstarted_at). |

### SubscriptionBillingHoldPreviousAttributesInput.reason

### SubscriptionBillingHoldPreviousAttributesInput.reason variant 1

anyOf variant 1: Why subscription billing cannot proceed. Treat unrecognized values as other..

- Value shape: string. Why subscription billing cannot proceed. Treat unrecognized values as other. Values: `"configuration"`, `"platform_review"`, `"flint_restriction"`, `"payment_account_disconnected"`, `"automatic_tax_destination_unsupported"`, `"other"`.

### SubscriptionBillingHoldPreviousAttributesInput.reason variant 2

anyOf variant 2.

- Value shape: null. Why subscription billing cannot proceed. Treat unrecognized values as other. 

### SubscriptionBillingHoldPreviousAttributesInput.started_at

### SubscriptionBillingHoldPreviousAttributesInput.started_at variant 1

anyOf variant 1: When this billing hold started..

- Value shape: string. When this billing hold started. When this billing hold started. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### SubscriptionBillingHoldPreviousAttributesInput.started_at variant 2

anyOf variant 2.

- Value shape: null. When this billing hold started. 

