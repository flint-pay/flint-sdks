[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PaymentLinkLegalPatchRequestInput

Request input. Response: [LegalSettingsRequest](../models/LegalSettingsRequest.md#legalsettingsrequest).

Changes to a payment link's legal links and terms setting. Send null on a URL to clear it.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `contract_url` | Optional | string or null | Use an HTTPS URL without a username or password. Send null to clear it. minLength: `1`. maxLength: `2048`. |
| `refund_policy_url` | Optional | string or null | Use an HTTPS URL without a username or password. Send null to clear it. minLength: `1`. maxLength: `2048`. |
| `require_terms_of_service` | Optional | boolean | Whether the buyer must accept the terms of service before paying. |
| `shipping_policy_url` | Optional | string or null | Use an HTTPS URL without a username or password. Send null to clear it. minLength: `1`. maxLength: `2048`. |
| `terms_of_service_url` | Optional | string or null | Use an HTTPS URL without a username or password. Send null to clear it. minLength: `1`. maxLength: `2048`. |

