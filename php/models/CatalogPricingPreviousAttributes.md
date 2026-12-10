[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CatalogPricingPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `minimum_quantity` | Optional | integer or null | Minimum quantity of the applied break. Null when the base price applies. `minimum_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1catalog_pricing-variant-1minimum_quantity). |
| `price_list_id` | Optional | string or null | Price list providing the selected schedule. Null when the variant's default schedule applies. `price_list_id`: [declared alternatives](../models/CatalogPricingPreviousAttributes.md#catalogpricingpreviousattributesprice_list_id). |
| `source` | Optional | string or null | Source of the selected schedule. New source values may be added. Values: `"variant"`, `"price_list"`. `source`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1catalog_pricing-variant-1source). |

### CatalogPricingPreviousAttributes.minimum_quantity

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.catalog_pricing variant 1.minimum_quantity](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1catalog_pricing-variant-1minimum_quantity).

### CatalogPricingPreviousAttributes.price_list_id

### CatalogPricingPreviousAttributes.price_list_id variant 1

anyOf variant 1: Price list providing the selected schedule. Null when the variant's default schedule applies..

- Value shape: string. Price list providing the selected schedule. Null when the variant's default schedule applies. 

### CatalogPricingPreviousAttributes.price_list_id variant 2

anyOf variant 2.

- Value shape: null. Price list providing the selected schedule. Null when the variant's default schedule applies. 

### CatalogPricingPreviousAttributes.source

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.catalog_pricing variant 1.source](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1catalog_pricing-variant-1source).

