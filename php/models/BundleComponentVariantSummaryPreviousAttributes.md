[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BundleComponentVariantSummaryPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `is_available_for_sale` | Optional | boolean or null | Whether the component's variant and its product are both active. `is_available_for_sale`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant-variant-1is_available_for_sale). |
| `name` | Optional | string or null | Name of the component's variant, when set. `name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant-variant-1name). |
| `product_id` | Optional | string or null | Identifier of the product this component variant belongs to. `product_id`: [declared alternatives](../models/BundleComponentVariantSummaryPreviousAttributes.md#bundlecomponentvariantsummarypreviousattributesproduct_id). |
| `product_name` | Optional | string or null | Name of the product the variant belongs to. `product_name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant-variant-1product_name). |
| `selected_options` | Optional | Array of [SelectedProductOptionPreviousAttributes](../models/SelectedProductOptionPreviousAttributes.md#selectedproductoptionpreviousattributes) or null | Option names and values selected by the component's variant. `selected_options`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant-variant-1selected_options). |
| `sku` | Optional | string or null | Stock keeping unit assigned to the component's variant, when set. `sku`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant-variant-1sku). |
| `variant_id` | Optional | string or null | Identifier of the product variant included in the component. `variant_id`: [declared alternatives](../models/BundleComponentVariantSummaryPreviousAttributes.md#bundlecomponentvariantsummarypreviousattributesvariant_id). |

### BundleComponentVariantSummaryPreviousAttributes.is_available_for_sale

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.is_available_for_sale](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant-variant-1is_available_for_sale).

### BundleComponentVariantSummaryPreviousAttributes.name

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.name](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant-variant-1name).

### BundleComponentVariantSummaryPreviousAttributes.product_id

### BundleComponentVariantSummaryPreviousAttributes.product_id variant 1

anyOf variant 1: Identifier of the product this component variant belongs to..

- Value shape: string. Identifier of the product this component variant belongs to. 

### BundleComponentVariantSummaryPreviousAttributes.product_id variant 2

anyOf variant 2.

- Value shape: null. Identifier of the product this component variant belongs to. 

### BundleComponentVariantSummaryPreviousAttributes.product_name

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.product_name](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant-variant-1product_name).

### BundleComponentVariantSummaryPreviousAttributes.selected_options

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.selected_options](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant-variant-1selected_options).

### BundleComponentVariantSummaryPreviousAttributes.sku

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.sku](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant-variant-1sku).

### BundleComponentVariantSummaryPreviousAttributes.variant_id

### BundleComponentVariantSummaryPreviousAttributes.variant_id variant 1

anyOf variant 1: Identifier of the product variant included in the component..

- Value shape: string. Identifier of the product variant included in the component. 

### BundleComponentVariantSummaryPreviousAttributes.variant_id variant 2

anyOf variant 2.

- Value shape: null. Identifier of the product variant included in the component. 

