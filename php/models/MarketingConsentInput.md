[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## MarketingConsentInput

The buyer's recorded consent to receive marketing email at a specific address.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `checkout_session_id` | Optional | string | The session where the buyer opted in. Present for checkout grants. Example: `"cs_01KEZF7C004JRWFW43H037MQRN"`. |
| `consent_text` | Required | string | The words the buyer agreed to. |
| `email` | Required | string | The address covered by this grant. Later changes to the customer's address leave this value unchanged. Format: `email`. Example: `"buyer@example.com"`. |
| `granted_at` | Required | string | When the buyer started payment with the box ticked or when they gave consent recorded by the merchant. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `source` | Required | string | Where the consent was collected. Values: `"checkout"`, `"merchant"`. |
| `status` | Required | string | Send marketing email only while this is granted. Values: `"granted"`, `"withdrawn"`. |
| `withdrawal_source` | Optional | string | Who withdrew this grant. Present after withdrawal. Values: `"buyer"`, `"merchant"`. |
| `withdrawn_at` | Optional | string | When the buyer or merchant withdrew this grant. Present after withdrawal. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |

