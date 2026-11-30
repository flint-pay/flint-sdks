[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReadinessActionInput

A step that moves a merchant capability or readiness axis forward, with the party that must do it (`owner`) and any required fields.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `action_type` | Required | string | The kind of step to take. Each value says what the step is and who carries it out. Values: [13 declared values](#readinessactioninput-action_type-values). |
| `merchant_account_session` | Optional | [ReadinessMerchantAccountSessionInput](../models/ReadinessMerchantAccountSessionInput.md#readinessmerchantaccountsessioninput) | Request body for `POST /v1/merchant-account-sessions`, on a `create_merchant_account_session` action. Send it unchanged. Shared request body for `create_merchant_account_session` next actions in readiness, onboarding, errors, and warnings. Send unchanged to POST /v1/merchant-account-sessions; components and collection policy describe which requirements to collect. |
| `owner` | Required | string | Who has to act on this step. Values: `"integrator"`, `"merchant"`, `"flint"`. |
| `required_fields` | Optional | Array of string | Paths in the action's target request body, using dotted JSON paths from the request root. For advance_onboarding, profile fields use profile.website_url, profile.support_email, profile.support_phone and profile.support_url. Top-level inputs such as country, requested_capabilities and name stay bare. |
| `url` | Optional | string | The API endpoint for this step, when one applies. |

#### ReadinessActionInput action_type values

- `"advance_onboarding"`
- `"create_merchant_account_session"`
- `"wait_for_review"`
- `"settle_flint_balance"`
- `"set_tax_category"`
- `"update_payment_settings"`
- `"replace_default_payout_destination"`
- `"open_dashboard_verification"`
- `"open_provider_dashboard"`
- `"reconnect_payments_account"`
- `"update_business_profile"`
- `"contact_support"`
- `"other"`

