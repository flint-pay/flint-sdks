[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReadinessRecommendationInput

An optional payment processor recommendation and the actions available to complete it.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `next_actions` | Required | Array of [ReadinessActionInput](../models/ReadinessActionInput.md#readinessactioninput) | Actions to complete this recommendation. Empty when no action is available. On merchant-owned accounts, the merchant uses the provider dashboard. On Flint-owned accounts, follow the action to create a merchant account session or complete verification in the Flint Dashboard. A session for `additional_account_information` collects current and future requirements without targeting specific fields. |
| `requirement` | Required | string | Flint requirement code. `identity_verification` means the person responsible for the account can verify their identity with the payment processor. New codes can appear. Treat an unknown code as `additional_account_information`. Values: [37 declared values](MerchantAccountSessionCreateRequestInput.md#merchantaccountsessioncreaterequestinput-targeted_requirements--values). |

