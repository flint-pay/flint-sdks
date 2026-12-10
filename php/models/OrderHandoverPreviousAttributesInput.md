[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderHandoverPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `location_id` | Optional | string or null | Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location. `location_id`: [declared alternatives](../models/OrderClosedInstalledMerchantsEventInput.md#orderclosedinstalledmerchantseventinputdataprevious_attributeshandover-variant-1location_id). |
| `timezone` | Optional | string or null | IANA timezone for displaying the pickup window. Defaults to the location timezone, then the merchant timezone, then UTC. `timezone`: [declared alternatives](../models/OrderClosedInstalledMerchantsEventInput.md#orderclosedinstalledmerchantseventinputdataprevious_attributeshandover-variant-1timezone). |
| `type` | Optional | (string or null) | Selects whether goods are handed over at payment or held for pickup. Values: `"carry_out"`, `"pickup"`. `type`: [declared alternatives](../models/OrderClosedInstalledMerchantsEventInput.md#orderclosedinstalledmerchantseventinputdataprevious_attributeshandover-variant-1type), [declared alternatives](../models/OrderClosedInstalledMerchantsEventInput.md#orderclosedinstalledmerchantseventinputdataprevious_attributeshandover-variant-2type). |
| `window_end_at` | Optional | string or null | End of the pickup window, as an RFC 3339 timestamp. Requires window_start_at and must be after it and at most 24 hours later. `window_end_at`: [declared alternatives](../models/OrderClosedInstalledMerchantsEventInput.md#orderclosedinstalledmerchantseventinputdataprevious_attributeshandover-variant-1window_end_at). |
| `window_start_at` | Optional | string or null | Promised pickup time, as an RFC 3339 timestamp. Past times are accepted. `window_start_at`: [declared alternatives](../models/OrderClosedInstalledMerchantsEventInput.md#orderclosedinstalledmerchantseventinputdataprevious_attributeshandover-variant-1window_start_at). |

### OrderHandoverPreviousAttributesInput variant 1: `type` = `"carry_out"`

anyOf OrderHandoverCarryOutPreviousAttributes.

- Constraints for `type`: Values: `"carry_out"`.

### OrderHandoverPreviousAttributesInput variant 2: `type` = `"pickup"`

anyOf OrderHandoverPickupPreviousAttributes.

- Constraints for `type`: Values: `"pickup"`.

### OrderHandoverPreviousAttributesInput.location_id

Declared alternatives: [OrderClosedInstalledMerchantsEventInput.data.previous_attributes.handover variant 1.location_id](../models/OrderClosedInstalledMerchantsEventInput.md#orderclosedinstalledmerchantseventinputdataprevious_attributeshandover-variant-1location_id).

### OrderHandoverPreviousAttributesInput.timezone

Declared alternatives: [OrderClosedInstalledMerchantsEventInput.data.previous_attributes.handover variant 1.timezone](../models/OrderClosedInstalledMerchantsEventInput.md#orderclosedinstalledmerchantseventinputdataprevious_attributeshandover-variant-1timezone).

### OrderHandoverPreviousAttributesInput variant 1.type

Declared alternatives: [OrderClosedInstalledMerchantsEventInput.data.previous_attributes.handover variant 1.type](../models/OrderClosedInstalledMerchantsEventInput.md#orderclosedinstalledmerchantseventinputdataprevious_attributeshandover-variant-1type).

### OrderHandoverPreviousAttributesInput.window_end_at

Declared alternatives: [OrderClosedInstalledMerchantsEventInput.data.previous_attributes.handover variant 1.window_end_at](../models/OrderClosedInstalledMerchantsEventInput.md#orderclosedinstalledmerchantseventinputdataprevious_attributeshandover-variant-1window_end_at).

### OrderHandoverPreviousAttributesInput.window_start_at

Declared alternatives: [OrderClosedInstalledMerchantsEventInput.data.previous_attributes.handover variant 1.window_start_at](../models/OrderClosedInstalledMerchantsEventInput.md#orderclosedinstalledmerchantseventinputdataprevious_attributeshandover-variant-1window_start_at).

### OrderHandoverPreviousAttributesInput variant 2.type

Declared alternatives: [OrderClosedInstalledMerchantsEventInput.data.previous_attributes.handover variant 2.type](../models/OrderClosedInstalledMerchantsEventInput.md#orderclosedinstalledmerchantseventinputdataprevious_attributeshandover-variant-2type).

