[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BuyerCustomer

A merchant's customer profile.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `billing_address` | Required | [Address](../models/Address.md#address) or null | The customer's default billing address: a copy of the saved address marked is_default_billing. Read-only; change it with is_default_billing through /v1/me/addresses. `null` when no saved address is the billing default. |
| `created_at` | Required | string | RFC3339 timestamp. Format: `date-time`. |
| `customer_id` | Required | string | Unique identifier for this customer, prefixed `cus_`. |
| `default_payment_method_id` | Required | string or null | ID of the customer's default off-session payment method. Existing subscriptions keep their own payment_method_id when the default changes. `null` when none is set. |
| `email` | Required | string or null | Customer email. `null` when the customer has none. Unique among the environment's customers. |
| `marketing_consent` | Optional | [MarketingConsent](../models/MarketingConsent.md#marketingconsent) | Current consent to receive the merchant’s marketing email. Absent until a grant is recorded. A withdrawal retains the grant evidence. The buyer's recorded consent to receive marketing email at a specific address. `marketing_consent`: [field definitions](../models/CustomerResponse.md#customerresponsedatamarketing_consent). |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. |
| `name` | Required | string or null | Customer name. `null` when none is set. |
| `origin` | Required | string | `flint` for a customer created in Flint, or `imported` for a customer imported from your payment provider account. Values: `"flint"`, `"provider_dashboard"`, `"imported"`. |
| `phone` | Required | string or null | Customer phone number. `null` when none is set. |
| `shipping_address` | Required | [Address](../models/Address.md#address) or null | The customer's default shipping address: a copy of the saved address marked is_default_shipping. Read-only; change it with is_default_shipping through /v1/me/addresses. `null` when no saved address is the shipping default. |
| `status` | Required | string | Where the customer is in the deletion lifecycle. Values: `"active"`, `"deletion_processing"`, `"deleted"`. |
| `tax_identity` | Required | null | `null` when the caller is a customer session, which never sees the tax identity. |
| `updated_at` | Required | string | RFC3339 timestamp. Format: `date-time`. |
| `version` | Required | integer | Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write. Format: `uint64`. minimum: `1`. |

### BuyerCustomer.marketing_consent

Field definitions: [CustomerResponse.data.marketing_consent](../models/CustomerResponse.md#customerresponsedatamarketing_consent).

