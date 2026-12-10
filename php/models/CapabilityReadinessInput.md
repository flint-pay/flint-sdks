[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CapabilityReadinessInput

Merchant capability readiness for a payment or money movement capability.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `blocked_since` | Optional | string or null | Start of the current continuous blocked period, as an RFC 3339 UTC timestamp. A change to the reason preserves the start. Flint may treat a brief unblock that it didn't publish as part of the same blocked period. Omitted when the status is not blocked or the start is unknown. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `capability` | Required | string | Flint-owned capability name. Payment capabilities describe transaction acceptance readiness; money movement capabilities describe payout and balance movement readiness. Values: [9 declared values](#capabilityreadinessinput-capability-values). |
| `domain` | Required | string | Product domain this capability belongs to: payments for payment acceptance or money_movement for balances and payouts. Values: `"money_movement"`, `"payments"`. |
| `next_actions` | Required | Array of [ReadinessActionInput](../models/ReadinessActionInput.md#readinessactioninput) | Actions that can remediate or refresh this capability when Flint can suggest one. |
| `requirements` | Required | [ReadinessRequirementsInput](../models/ReadinessRequirementsInput.md#readinessrequirementsinput) | Merchant requirements that affect this capability. Account information requirements for a merchant, grouped as currently due, eventually due, past due, and pending verification. |
| `status` | Required | string | Current readiness status for this capability. Values: `"ready"`, `"pending"`, `"blocked"`, `"not_requested"`, `"not_available"`. |
| `status_reason` | Optional | string | Why readiness has its current status. MERCHANT_NOT_READY uses onboarding_required for onboarding_not_started, requirements_due, requirements_past_due and pending_verification, and platform_review when Flint pauses payments, payouts, or both for its own review. `null` when no reason applies. Values: [23 declared values](#capabilityreadinessinput-status_reason-values). |

#### CapabilityReadinessInput capability values

- `"accept_card_payments"`
- `"save_payment_methods"`
- `"accept_affirm_payments"`
- `"accept_ach_debit_payments"`
- `"receive_payouts"`
- `"create_standard_payouts"`
- `"manage_payout_destinations"`
- `"manage_payout_settings"`
- `"accept_apple_pay_payments"`

#### CapabilityReadinessInput status_reason values

- `"provisioning"`
- `"onboarding_not_started"`
- `"requirements_due"`
- `"requirements_past_due"`
- `"pending_verification"`
- `"account_rejected"`
- `"disabled_by_platform_policy"`
- `"billing_suspended"`
- `"platform_review"`
- `"processing_not_enabled"`
- `"platform_funding_unavailable"`
- `"tax_category_required"`
- `"service_unavailable"`
- `"payment_option_access_not_provisioned"`
- `"payment_option_activation_pending"`
- `"payment_option_not_in_plan"`
- `"payment_option_not_available"`
- `"payment_option_declined_by_processor"`
- `"capability_not_active"`
- `"payment_account_disconnected"`
- `"managed_externally"`
- `"business_website_required"`
- `"other"`

