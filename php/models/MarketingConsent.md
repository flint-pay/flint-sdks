[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## MarketingConsent

The buyer's recorded consent to receive marketing email at a specific address.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `checkout_session_id` | Optional | string | The session where the buyer opted in. Present for checkout grants. |
| `consent_text` | Required | string | The words the buyer agreed to. |
| `email` | Required | string | The address covered by this grant. Later changes to the customer's address leave this value unchanged. Format: `email`. |
| `granted_at` | Required | string | When the buyer started payment with the box ticked or when they gave consent recorded by the merchant. Format: `date-time`. |
| `source` | Required | string | Where the consent was collected. Values: `"checkout"`, `"merchant"`. |
| `status` | Required | string | Send marketing email only while this is granted. Values: `"granted"`, `"withdrawn"`. |
| `withdrawal_source` | Optional | string | Who withdrew this grant. Present after withdrawal. Values: `"buyer"`, `"merchant"`. |
| `withdrawn_at` | Optional | string | When the buyer or merchant withdrew this grant. Present after withdrawal. Format: `date-time`. |

