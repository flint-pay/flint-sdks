[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderHandoverCarryOutPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `location_id` | Optional | string or null | Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location. `location_id`: [declared alternatives](../models/OrderClosedInstalledMerchantsEventInput.md#orderclosedinstalledmerchantseventinputdataprevious_attributeshandover-variant-1location_id). |
| `type` | Optional | string or null | Selects whether goods are handed over at payment or held for pickup. Values: `"carry_out"`. `type`: [declared alternatives](../models/OrderHandoverCarryOutPreviousAttributesInput.md#orderhandovercarryoutpreviousattributesinputtype). |

### OrderHandoverCarryOutPreviousAttributesInput.location_id

Declared alternatives: [OrderClosedInstalledMerchantsEventInput.data.previous_attributes.handover variant 1.location_id](../models/OrderClosedInstalledMerchantsEventInput.md#orderclosedinstalledmerchantseventinputdataprevious_attributeshandover-variant-1location_id).

### OrderHandoverCarryOutPreviousAttributesInput.type

### OrderHandoverCarryOutPreviousAttributesInput.type variant 1

anyOf variant 1: Selects whether goods are handed over at payment or held for pickup..

- Value shape: string. Selects whether goods are handed over at payment or held for pickup. Values: `"carry_out"`.

### OrderHandoverCarryOutPreviousAttributesInput.type variant 2

anyOf variant 2.

- Value shape: null. Selects whether goods are handed over at payment or held for pickup. 

