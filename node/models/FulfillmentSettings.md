[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## FulfillmentSettings







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `approval_required` | Optional | boolean | Whether a new fulfillment must be accepted before it can move into preparation, movement, or completion. Defaults to false. |
| `automatic_shipment_completion` | Optional | [AutomaticShipmentCompletionSettings](../models/AutomaticShipmentCompletionSettings.md#automaticshipmentcompletionsettings) | Patch object: fields you send are applied, fields you omit are unchanged. Controls automatic completion of dispatched shipment fulfillments. `automatic_shipment_completion`: [field definitions](../models/FulfillmentSettings.md#fulfillmentsettings-variant-1automatic_shipment_completion), [field definitions](../models/FulfillmentSettings.md#fulfillmentsettings-variant-2automatic_shipment_completion). |

### FulfillmentSettings variant 1

anyOf variant 1: Declared schema FulfillmentSettings. Merchant fulfillment settings for approval and automatic shipment completion..

No additional constraints.

### FulfillmentSettings variant 2

anyOf variant 2: Declared schema FulfillmentSettingsRequest. Merchant fulfillment settings for approval and automatic shipment completion..

No additional constraints.

### FulfillmentSettings variant 1.automatic_shipment_completion

Patch object: fields you send are applied, fields you omit are unchanged. Controls automatic completion of dispatched shipment fulfillments. Patch object: fields you send are applied, fields you omit are unchanged. Controls when Flint marks a dispatched shipment delivered automatically. minProperties: `1`.

Field definitions: [shared fields](AutomaticShipmentCompletionSettings.md#automaticshipmentcompletionsettings).

### FulfillmentSettings variant 2.automatic_shipment_completion

Patch object: fields you send are applied, fields you omit are unchanged. Controls automatic completion of dispatched shipment fulfillments. Patch object: fields you send are applied, fields you omit are unchanged. Controls when Flint marks a dispatched shipment delivered automatically. minProperties: `1`.

Field definitions: [shared fields](AutomaticShipmentCompletionSettings.md#automaticshipmentcompletionsettings).

