[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## UpdateSettingsRequestInput

The request body for: Update merchant settings.

minProperties: `1`.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `branding` | Optional | [BrandingSettingsRequestInput](../models/BrandingSettingsRequestInput.md#brandingsettingsrequestinput) or null | Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section. |
| `checkout` | Optional | [CheckoutSettingsRequestInput](../models/CheckoutSettingsRequestInput.md#checkoutsettingsrequestinput) or null | Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section. |
| `customer_account` | Optional | [CustomerAccountSettingsRequestInput](../models/CustomerAccountSettingsRequestInput.md#customeraccountsettingsrequestinput) or null | Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section. Flint then serves the default Flint-hosted account, and GET /v1/settings omits customer_account. |
| `customer_email_delivery` | Optional | [CustomerEmailDeliverySettingsRequestInput](../models/CustomerEmailDeliverySettingsRequestInput.md#customeremaildeliverysettingsrequestinput) or null | Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section. |
| `expected_version` | Optional | integer | The Settings.version last read by the caller. Required when tax_identity is present, including null. Stale versions return VERSION_CONFLICT. Format: `uint64`. minimum: `1`. |
| `fulfillment` | Optional | [FulfillmentSettingsRequestInput](../models/FulfillmentSettingsRequestInput.md#fulfillmentsettingsrequestinput) or null | Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section. |
| `inventory` | Optional | [InventorySettingsRequestInput](../models/InventorySettingsRequestInput.md#inventorysettingsrequestinput) or null | Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section. |
| `invoices` | Optional | [InvoiceSettingsPatchInput](../models/InvoiceSettingsPatchInput.md#invoicesettingspatchinput) or null | Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section. |
| `legal` | Optional | [LegalSettingsRequestInput](../models/LegalSettingsRequestInput.md#legalsettingsrequestinput) or null | Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section. |
| `metadata` | Optional | [MetadataPatchRequestInput](../models/MetadataPatchRequestInput.md#metadatapatchrequestinput) or null | Merged by key. Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. |
| `payment_limits` | Optional | [PaymentLimitSettingsPatchInput](../models/PaymentLimitSettingsPatchInput.md#paymentlimitsettingspatchinput) or null | Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section. Clearing merchant limits preserves Flint support approvals. Cleared maps are omitted from reads. |
| `payments` | Optional | [PaymentSettingsPatchInput](../models/PaymentSettingsPatchInput.md#paymentsettingspatchinput) | Patch object: fields you send are applied, fields you omit are unchanged. Changes the statement text for new payments. Changes to the statement text for new payments. When payments_account.owner is merchant, changing or clearing the descriptor returns 409 ACTION_NOT_ALLOWED with reason managed_externally. |
| `promotions` | Optional | [PromotionSettingsRequestInput](../models/PromotionSettingsRequestInput.md#promotionsettingsrequestinput) or null | Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section. |
| `receipts` | Optional | [ReceiptSettingsPatchInput](../models/ReceiptSettingsPatchInput.md#receiptsettingspatchinput) or null | Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section. |
| `subscriptions` | Optional | [SubscriptionSettingsRequestInput](../models/SubscriptionSettingsRequestInput.md#subscriptionsettingsrequestinput) or null | Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section. |
| `tax` | Optional | [TaxSettingsRequestInput](../models/TaxSettingsRequestInput.md#taxsettingsrequestinput) or null | Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section. |
| `tax_identity` | Optional | [TaxIdentityPatchInput](../models/TaxIdentityPatchInput.md#taxidentitypatchinput) or null | Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section. Legal identity displayed on invoices, credit notes, and receipts. Requires expected_version whenever present. |
| `tipping` | Optional | [TippingSettingsPatchInput](../models/TippingSettingsPatchInput.md#tippingsettingspatchinput) or null | Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section. |

