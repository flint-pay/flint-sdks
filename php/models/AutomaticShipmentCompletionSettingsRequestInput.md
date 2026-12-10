[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## AutomaticShipmentCompletionSettingsRequestInput

Patch object: fields you send are applied, fields you omit are unchanged. Controls when Flint marks a dispatched shipment delivered automatically.

minProperties: `1`.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `enabled` | Optional | boolean | Whether Flint completes dispatched shipment fulfillments automatically. Flint skips shipments with a carrier exception, delivery attempt, or return to sender. Default: `true`. |
| `grace_period_days` | Optional | integer | Number of 24-hour days to wait after the delivery estimate. Set to 0 to make the shipment due at the estimate. Changes apply to shipments already dispatched. Format: `int32`. minimum: `0`. maximum: `90`. Default: `7`. |

