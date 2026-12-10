[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## SelectedProductOptionPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `option_id` | Optional | string or null | Identifier of the selected product option. `option_id`: [declared alternatives](../models/SelectedProductOptionPreviousAttributes.md#selectedproductoptionpreviousattributesoption_id). |
| `option_name` | Optional | string or null | Name of the selected product option. `option_name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1selected_options-variant-1-fields-1option_name). |
| `option_value_id` | Optional | string or null | Identifier of the selected option value. `option_value_id`: [declared alternatives](../models/SelectedProductOptionPreviousAttributes.md#selectedproductoptionpreviousattributesoption_value_id). |
| `value` | Optional | string or null | Selected value of the product option. `value`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1selected_options-variant-1-fields-1value). |

### SelectedProductOptionPreviousAttributes.option_id

### SelectedProductOptionPreviousAttributes.option_id variant 1

anyOf variant 1: Identifier of the selected product option..

- Value shape: string. Identifier of the selected product option. 

### SelectedProductOptionPreviousAttributes.option_id variant 2

anyOf variant 2.

- Value shape: null. Identifier of the selected product option. 

### SelectedProductOptionPreviousAttributes.option_name

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1.[] fields 1.option_name](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1selected_options-variant-1-fields-1option_name).

### SelectedProductOptionPreviousAttributes.option_value_id

### SelectedProductOptionPreviousAttributes.option_value_id variant 1

anyOf variant 1: Identifier of the selected option value..

- Value shape: string. Identifier of the selected option value. 

### SelectedProductOptionPreviousAttributes.option_value_id variant 2

anyOf variant 2.

- Value shape: null. Identifier of the selected option value. 

### SelectedProductOptionPreviousAttributes.value

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1.[] fields 1.value](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1selected_options-variant-1-fields-1value).

