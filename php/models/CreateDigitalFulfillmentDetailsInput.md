[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateDigitalFulfillmentDetailsInput

Digital fulfillment details you supply when creating a fulfillment: the delivery URL.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `delivery_url` | Optional | string | Absolute HTTPS URL where the recipient can access the delivered digital goods. Use at most 2048 characters without credentials or whitespace. minLength: `1`. |

