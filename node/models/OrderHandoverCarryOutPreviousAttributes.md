[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderHandoverCarryOutPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `location_id` | Optional | string or null | Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location. `location_id`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributeshandover-variant-1location_id). |
| `type` | Optional | string or null | Selects whether goods are handed over at payment or held for pickup. Values: `"carry_out"`. `type`: [declared alternatives](../models/OrderHandoverCarryOutPreviousAttributes.md#orderhandovercarryoutpreviousattributestype). |

### OrderHandoverCarryOutPreviousAttributes.location_id

Declared alternatives: [OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.location_id](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributeshandover-variant-1location_id).

### OrderHandoverCarryOutPreviousAttributes.type

### OrderHandoverCarryOutPreviousAttributes.type variant 1

anyOf variant 1: Selects whether goods are handed over at payment or held for pickup..

- Value shape: string. Selects whether goods are handed over at payment or held for pickup. Values: `"carry_out"`.

### OrderHandoverCarryOutPreviousAttributes.type variant 2

anyOf variant 2.

- Value shape: null. Selects whether goods are handed over at payment or held for pickup. 

