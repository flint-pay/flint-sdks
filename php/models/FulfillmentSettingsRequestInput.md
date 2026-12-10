[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## FulfillmentSettingsRequestInput

Merchant fulfillment settings for approval and automatic shipment completion.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `approval_required` | Optional | boolean | Whether a new fulfillment must be accepted before it can move into preparation, movement, or completion. Defaults to false. |
| `automatic_shipment_completion` | Optional | [AutomaticShipmentCompletionSettingsRequestInput](../models/AutomaticShipmentCompletionSettingsRequestInput.md#automaticshipmentcompletionsettingsrequestinput) | Patch object: fields you send are applied, fields you omit are unchanged. Controls automatic completion of dispatched shipment fulfillments. Patch object: fields you send are applied, fields you omit are unchanged. Controls when Flint marks a dispatched shipment delivered automatically. minProperties: `1`. |

