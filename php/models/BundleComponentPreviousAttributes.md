[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BundleComponentPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `bundle_component_id` | Optional | string or null | Stable identifier of this component within its bundle. `bundle_component_id`: [declared alternatives](../models/BundleComponentPreviousAttributes.md#bundlecomponentpreviousattributesbundle_component_id). |
| `delivery_configuration_reason` | Optional | string or null | Reason the component's delivery configuration needs attention. Values: `"delivery_profile_missing"`, `"delivery_profile_inactive"`. `delivery_configuration_reason`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1delivery_configuration_reason). |
| `delivery_configuration_status` | Optional | string or null | Whether the component's delivery configuration is ready, needs attention, or does not apply. Values: `"configured"`, `"action_required"`, `"not_applicable"`. `delivery_configuration_status`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1delivery_configuration_status). |
| `delivery_profile_id` | Optional | string or null | Delivery profile used for this component, including any component override. `delivery_profile_id`: [declared alternatives](../models/BundleComponentPreviousAttributes.md#bundlecomponentpreviousattributesdelivery_profile_id). |
| `position` | Optional | integer or null | Display order among the bundle's components, starting at zero. `position`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1position). |
| `product_id` | Optional | string or null | Identifier of the product the component's variant belongs to. `product_id`: [declared alternatives](../models/BundleComponentPreviousAttributes.md#bundlecomponentpreviousattributesproduct_id). |
| `quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. `quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1quantity). |
| `variant` | Optional | [BundleComponentVariantSummaryPreviousAttributes](../models/BundleComponentVariantSummaryPreviousAttributes.md#bundlecomponentvariantsummarypreviousattributes) or null | Summary of the component's variant and its selected options. `variant`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant). |
| `variant_id` | Optional | string or null | Identifier of the product variant included in the bundle. `variant_id`: [declared alternatives](../models/BundleComponentPreviousAttributes.md#bundlecomponentpreviousattributesvariant_id). |

### BundleComponentPreviousAttributes.bundle_component_id

### BundleComponentPreviousAttributes.bundle_component_id variant 1

anyOf variant 1: Stable identifier of this component within its bundle..

- Value shape: string. Stable identifier of this component within its bundle. 

### BundleComponentPreviousAttributes.bundle_component_id variant 2

anyOf variant 2.

- Value shape: null. Stable identifier of this component within its bundle. 

### BundleComponentPreviousAttributes.delivery_configuration_reason

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.delivery_configuration_reason](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1delivery_configuration_reason).

### BundleComponentPreviousAttributes.delivery_configuration_status

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.delivery_configuration_status](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1delivery_configuration_status).

### BundleComponentPreviousAttributes.delivery_profile_id

### BundleComponentPreviousAttributes.delivery_profile_id variant 1

anyOf variant 1: Delivery profile used for this component, including any component override..

- Value shape: string. Delivery profile used for this component, including any component override. 

### BundleComponentPreviousAttributes.delivery_profile_id variant 2

anyOf variant 2.

- Value shape: null. Delivery profile used for this component, including any component override. 

### BundleComponentPreviousAttributes.position

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.position](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1position).

### BundleComponentPreviousAttributes.product_id

### BundleComponentPreviousAttributes.product_id variant 1

anyOf variant 1: Identifier of the product the component's variant belongs to..

- Value shape: string. Identifier of the product the component's variant belongs to. 

### BundleComponentPreviousAttributes.product_id variant 2

anyOf variant 2.

- Value shape: null. Identifier of the product the component's variant belongs to. 

### BundleComponentPreviousAttributes.quantity

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.quantity](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1quantity).

### BundleComponentPreviousAttributes.variant

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant).

### BundleComponentPreviousAttributes.variant_id

### BundleComponentPreviousAttributes.variant_id variant 1

anyOf variant 1: Identifier of the product variant included in the bundle..

- Value shape: string. Identifier of the product variant included in the bundle. 

### BundleComponentPreviousAttributes.variant_id variant 2

anyOf variant 2.

- Value shape: null. Identifier of the product variant included in the bundle. 

