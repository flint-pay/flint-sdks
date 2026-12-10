[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## InvoiceTipPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Fixed tip amount, when the tip is set as an amount. |
| `description` | Optional | string or null | Optional description that stays on the tip for your reporting. `description`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributestips-variant-1-fields-1description). |
| `name` | Optional | string or null | Optional name that stays on the tip for your reporting. `name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributestips-variant-1-fields-1name). |
| `percent` | Optional | number or null | Tip percentage in percentage points, such as `18` for 18%, when the tip is set as a percent. `percent`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributestips-variant-1-fields-1percent). |

### InvoiceTipPreviousAttributes.description

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.description](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributestips-variant-1-fields-1description).

### InvoiceTipPreviousAttributes.name

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.name](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributestips-variant-1-fields-1name).

### InvoiceTipPreviousAttributes.percent

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.percent](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributestips-variant-1-fields-1percent).

