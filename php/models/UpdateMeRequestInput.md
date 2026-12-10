[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## UpdateMeRequestInput

The request body for: Update the current buyer profile.

minProperties: `1`.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `default_payment_method_id` | Optional | string or null | The active off_session payment method to use by default. Omit to leave unchanged; null clears it. minLength: `1`. Example: `"pm_01KEZF7C0034B248TXXE4NXYFZ"`. |
| `expected_version` | Optional | integer | The customer version you read. A different version refuses the update. Format: `uint64`. minimum: `1`. |
| `marketing_consent` | Optional | [MarketingConsentWithdrawalRequestInput](../models/MarketingConsentWithdrawalRequestInput.md#marketingconsentwithdrawalrequestinput) | Replaced as a whole: send every field you want to keep. Send status withdrawn to stop marketing email from this merchant. A withdrawal keeps the original grant evidence. Records or withdraws consent for marketing email. |
| `name` | Optional | string or null | Customer name, up to 255 characters (Unicode code points) after trimming surrounding whitespace. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Joiners and left-to-right and right-to-left marks are allowed. Send null to clear it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. |
| `phone` | Optional | string or null | E.164 phone number. Send null to remove it. minLength: `1`. |

