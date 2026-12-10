[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CapabilityReadinessPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `blocked_since` | Optional | string or null | Start of the current continuous blocked period, as an RFC 3339 UTC timestamp. A change to the reason preserves the start. Flint may treat a brief unblock that it didn't publish as part of the same blocked period. Omitted when the status is not blocked or the start is unknown. `blocked_since`: [declared alternatives](../models/CapabilityReadinessPreviousAttributesInput.md#capabilityreadinesspreviousattributesinputblocked_since). |
| `capability` | Optional | string or null | Flint-owned capability name. Payment capabilities describe transaction acceptance readiness; money movement capabilities describe payout and balance movement readiness. Values: [9 declared values](CapabilityReadinessInput.md#capabilityreadinessinput-capability-values). `capability`: [declared alternatives](../models/CapabilityReadinessPreviousAttributesInput.md#capabilityreadinesspreviousattributesinputcapability). |
| `domain` | Optional | string or null | Product domain this capability belongs to: payments for payment acceptance or money_movement for balances and payouts. Values: `"money_movement"`, `"payments"`. `domain`: [declared alternatives](../models/CapabilityReadinessPreviousAttributesInput.md#capabilityreadinesspreviousattributesinputdomain). |
| `next_actions` | Optional | Array of [ReadinessActionPreviousAttributesInput](../models/ReadinessActionPreviousAttributesInput.md#readinessactionpreviousattributesinput) or null | Actions that can remediate or refresh this capability when Flint can suggest one. `next_actions`: [declared alternatives](../models/CapabilityReadinessPreviousAttributesInput.md#capabilityreadinesspreviousattributesinputnext_actions). |
| `requirements` | Optional | [ReadinessRequirementsPreviousAttributesInput](../models/ReadinessRequirementsPreviousAttributesInput.md#readinessrequirementspreviousattributesinput) or null | Merchant requirements that affect this capability. |
| `status` | Optional | string or null | Current readiness status for this capability. Values: `"ready"`, `"pending"`, `"blocked"`, `"not_requested"`, `"not_available"`. `status`: [declared alternatives](../models/CapabilityReadinessPreviousAttributesInput.md#capabilityreadinesspreviousattributesinputstatus). |
| `status_reason` | Optional | string or null | Why readiness has its current status. MERCHANT_NOT_READY uses onboarding_required for onboarding_not_started, requirements_due, requirements_past_due and pending_verification, and platform_review when Flint pauses payments, payouts, or both for its own review. `null` when no reason applies. Values: [23 declared values](CapabilityReadinessInput.md#capabilityreadinessinput-status_reason-values). `status_reason`: [declared alternatives](../models/CapabilityReadinessPreviousAttributesInput.md#capabilityreadinesspreviousattributesinputstatus_reason). |

### CapabilityReadinessPreviousAttributesInput.blocked_since

### CapabilityReadinessPreviousAttributesInput.blocked_since variant 1

anyOf variant 1: Start of the current continuous blocked period, as an RFC 3339 UTC timestamp. A change to the reason preserves the start. Flint may treat a brief unblock that it didn't publish as part of the same blocked period. Omitted when the status is not blocked or the start is unknown..

- Value shape: string. Start of the current continuous blocked period, as an RFC 3339 UTC timestamp. A change to the reason preserves the start. Flint may treat a brief unblock that it didn't publish as part of the same blocked period. Omitted when the status is not blocked or the start is unknown. Start of the current continuous blocked period, as an RFC 3339 UTC timestamp. A change to the reason preserves the start. Flint may treat a brief unblock that it didn't publish as part of the same blocked period. Omitted when the status is not blocked or the start is unknown. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CapabilityReadinessPreviousAttributesInput.blocked_since variant 2

anyOf variant 2.

- Value shape: null. Start of the current continuous blocked period, as an RFC 3339 UTC timestamp. A change to the reason preserves the start. Flint may treat a brief unblock that it didn't publish as part of the same blocked period. Omitted when the status is not blocked or the start is unknown. 

### CapabilityReadinessPreviousAttributesInput.capability

### CapabilityReadinessPreviousAttributesInput.capability variant 1

anyOf variant 1: Flint-owned capability name. Payment capabilities describe transaction acceptance readiness; money movement capabilities describe payout and balance movement readiness..

- Value shape: string. Flint-owned capability name. Payment capabilities describe transaction acceptance readiness; money movement capabilities describe payout and balance movement readiness. Values: `"accept_card_payments"`, `"save_payment_methods"`, `"accept_affirm_payments"`, `"accept_ach_debit_payments"`, `"receive_payouts"`, `"create_standard_payouts"`, `"manage_payout_destinations"`, `"manage_payout_settings"`, `"accept_apple_pay_payments"`.

### CapabilityReadinessPreviousAttributesInput.capability variant 2

anyOf variant 2.

- Value shape: null. Flint-owned capability name. Payment capabilities describe transaction acceptance readiness; money movement capabilities describe payout and balance movement readiness. 

### CapabilityReadinessPreviousAttributesInput.domain

### CapabilityReadinessPreviousAttributesInput.domain variant 1

anyOf variant 1: Product domain this capability belongs to: payments for payment acceptance or money_movement for balances and payouts..

- Value shape: string. Product domain this capability belongs to: payments for payment acceptance or money_movement for balances and payouts. Values: `"money_movement"`, `"payments"`.

### CapabilityReadinessPreviousAttributesInput.domain variant 2

anyOf variant 2.

- Value shape: null. Product domain this capability belongs to: payments for payment acceptance or money_movement for balances and payouts. 

### CapabilityReadinessPreviousAttributesInput.next_actions

### CapabilityReadinessPreviousAttributesInput.next_actions variant 1

anyOf variant 1: Actions that can remediate or refresh this capability when Flint can suggest one..

- Value shape: Array of [ReadinessActionPreviousAttributesInput](../models/ReadinessActionPreviousAttributesInput.md#readinessactionpreviousattributesinput). Actions that can remediate or refresh this capability when Flint can suggest one. 

### CapabilityReadinessPreviousAttributesInput.next_actions variant 2

anyOf variant 2.

- Value shape: null. Actions that can remediate or refresh this capability when Flint can suggest one. 

### CapabilityReadinessPreviousAttributesInput.status

### CapabilityReadinessPreviousAttributesInput.status variant 1

anyOf variant 1: Current readiness status for this capability..

- Value shape: string. Current readiness status for this capability. Values: `"ready"`, `"pending"`, `"blocked"`, `"not_requested"`, `"not_available"`.

### CapabilityReadinessPreviousAttributesInput.status variant 2

anyOf variant 2.

- Value shape: null. Current readiness status for this capability. 

### CapabilityReadinessPreviousAttributesInput.status_reason

### CapabilityReadinessPreviousAttributesInput.status_reason variant 1

anyOf variant 1: Why readiness has its current status. MERCHANT_NOT_READY uses onboarding_required for onboarding_not_started, requirements_due, requirements_past_due and pending_verification, and platform_review when Flint pauses payments, payouts, or both for its own review. `null` when no reason applies..

- Value shape: string. Why readiness has its current status. MERCHANT_NOT_READY uses onboarding_required for onboarding_not_started, requirements_due, requirements_past_due and pending_verification, and platform_review when Flint pauses payments, payouts, or both for its own review. `null` when no reason applies. Values: `"provisioning"`, `"onboarding_not_started"`, `"requirements_due"`, `"requirements_past_due"`, `"pending_verification"`, `"account_rejected"`, `"disabled_by_platform_policy"`, `"billing_suspended"`, `"platform_review"`, `"processing_not_enabled"`, `"platform_funding_unavailable"`, `"tax_category_required"`, `"service_unavailable"`, `"payment_option_access_not_provisioned"`, `"payment_option_activation_pending"`, `"payment_option_not_in_plan"`, `"payment_option_not_available"`, `"payment_option_declined_by_processor"`, `"capability_not_active"`, `"payment_account_disconnected"`, `"managed_externally"`, `"business_website_required"`, `"other"`.

### CapabilityReadinessPreviousAttributesInput.status_reason variant 2

anyOf variant 2.

- Value shape: null. Why readiness has its current status. MERCHANT_NOT_READY uses onboarding_required for onboarding_not_started, requirements_due, requirements_past_due and pending_verification, and platform_review when Flint pauses payments, payouts, or both for its own review. `null` when no reason applies. 

