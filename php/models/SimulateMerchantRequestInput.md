[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## SimulateMerchantRequestInput

The request body for: Simulate a payment account disconnect or reconnect.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `outcome` | Required | string | The payment account state to simulate in this sandbox. Values: `"payment_account_disconnected"`, `"payment_account_reconnected"`. |

