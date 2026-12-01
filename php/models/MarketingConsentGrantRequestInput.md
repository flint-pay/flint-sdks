[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## MarketingConsentGrantRequestInput

Records or withdraws consent for marketing email.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `consent_text` | Required | string | The exact words the buyer agreed to. minLength: `1`. maxLength: `500`. |
| `granted_at` | Optional | string | When the buyer gave consent. Defaults to the current time. Future timestamps are invalid. Format: `date-time`. minLength: `1`. Example: `"2026-08-02T16:00:00Z"`. |
| `status` | Required | string | Whether to record a grant or withdraw the current grant. Values: `"granted"`. |

