[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReadinessRecommendationPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `next_actions` | Optional | Array of [ReadinessActionPreviousAttributesInput](../models/ReadinessActionPreviousAttributesInput.md#readinessactionpreviousattributesinput) or null | Actions to complete this recommendation. Empty when no action is available. On merchant-owned accounts, the merchant uses the provider dashboard. On Flint-owned accounts, follow the action to create a merchant account session or complete verification in the Flint Dashboard. A session for `additional_account_information` collects current and future requirements without targeting specific fields. `next_actions`: [declared alternatives](../models/ReadinessRecommendationPreviousAttributesInput.md#readinessrecommendationpreviousattributesinputnext_actions). |
| `requirement` | Optional | string or null | Flint requirement code. `identity_verification` means the person responsible for the account can verify their identity with the payment processor. New codes can appear. Treat an unknown code as `additional_account_information`. Values: [37 declared values](MerchantAccountSessionCreateRequestInput.md#merchantaccountsessioncreaterequestinput-targeted_requirements--values). `requirement`: [declared alternatives](../models/ReadinessRecommendationPreviousAttributesInput.md#readinessrecommendationpreviousattributesinputrequirement). |

### ReadinessRecommendationPreviousAttributesInput.next_actions

### ReadinessRecommendationPreviousAttributesInput.next_actions variant 1

anyOf variant 1: Actions to complete this recommendation. Empty when no action is available. On merchant-owned accounts, the merchant uses the provider dashboard. On Flint-owned accounts, follow the action to create a merchant account session or complete verification in the Flint Dashboard. A session for `additional_account_information` collects current and future requirements without targeting specific fields..

- Value shape: Array of [ReadinessActionPreviousAttributesInput](../models/ReadinessActionPreviousAttributesInput.md#readinessactionpreviousattributesinput). Actions to complete this recommendation. Empty when no action is available. On merchant-owned accounts, the merchant uses the provider dashboard. On Flint-owned accounts, follow the action to create a merchant account session or complete verification in the Flint Dashboard. A session for `additional_account_information` collects current and future requirements without targeting specific fields. 

### ReadinessRecommendationPreviousAttributesInput.next_actions variant 2

anyOf variant 2.

- Value shape: null. Actions to complete this recommendation. Empty when no action is available. On merchant-owned accounts, the merchant uses the provider dashboard. On Flint-owned accounts, follow the action to create a merchant account session or complete verification in the Flint Dashboard. A session for `additional_account_information` collects current and future requirements without targeting specific fields. 

### ReadinessRecommendationPreviousAttributesInput.requirement

### ReadinessRecommendationPreviousAttributesInput.requirement variant 1

anyOf variant 1: Flint requirement code. `identity_verification` means the person responsible for the account can verify their identity with the payment processor. New codes can appear. Treat an unknown code as `additional_account_information`..

- Value shape: string. Flint requirement code. `identity_verification` means the person responsible for the account can verify their identity with the payment processor. New codes can appear. Treat an unknown code as `additional_account_information`. Values: `"additional_account_information"`, `"business_address"`, `"business_description"`, `"business_directors"`, `"business_executives"`, `"business_name"`, `"business_owners"`, `"business_phone"`, `"business_support_email"`, `"business_support_phone"`, `"business_support_url"`, `"business_tax_id"`, `"business_verification_document"`, `"business_website"`, `"identity_verification"`, `"merchant_category_code"`, `"owner_address"`, `"owner_additional_identity_document"`, `"owner_date_of_birth"`, `"owner_first_name"`, `"owner_identity_document"`, `"owner_last_name"`, `"owner_tax_id_last_four"`, `"payout_destination"`, `"payout_destination_ownership_document"`, `"representative_address"`, `"representative_additional_identity_document"`, `"representative_date_of_birth"`, `"representative_email"`, `"representative_first_name"`, `"representative_identity_document"`, `"representative_last_name"`, `"representative_phone"`, `"representative_tax_id"`, `"representative_tax_id_last_four"`, `"terms_acceptance"`, `"statement_descriptor"`.

### ReadinessRecommendationPreviousAttributesInput.requirement variant 2

anyOf variant 2.

- Value shape: null. Flint requirement code. `identity_verification` means the person responsible for the account can verify their identity with the payment processor. New codes can appear. Treat an unknown code as `additional_account_information`. 

