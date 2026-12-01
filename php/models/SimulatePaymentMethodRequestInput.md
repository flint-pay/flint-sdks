[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## SimulatePaymentMethodRequestInput

The request body for: Simulate an imported payment method.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `card_brand` | Optional | string | Brand of the test card. Omit for Visa. Default: `"visa"`. Values: `"visa"`, `"mastercard"`, `"amex"`, `"discover"`. |
| `customer_id` | Required | string | ID of an active customer with an email address in this sandbox. minLength: `1`. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `outcome` | Required | string | Use `imported` to create a saved test card as if it had been imported. Values: `"imported"`. |

