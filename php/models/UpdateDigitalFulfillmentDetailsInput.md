[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## UpdateDigitalFulfillmentDetailsInput

Digital fulfillment fields to change when updating a fulfillment: delivery time and URL. Send null to clear a field.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `delivered_at` | Optional | string or null | RFC3339 timestamp. Send null to clear it. Format: `date-time`. minLength: `1`. Example: `"2026-08-02T16:00:00Z"`. |
| `delivery_url` | Optional | string or null | Absolute HTTPS URL where the recipient can access the delivered digital goods. Use at most 2048 characters without credentials or whitespace. Send null to clear it. minLength: `1`. |

