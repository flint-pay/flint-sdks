[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## RefundLineItemAllocationPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `adjustment_refunds` | Optional | Array of [RefundLineItemAdjustmentRefundPreviousAttributes](../models/RefundLineItemAdjustmentRefundPreviousAttributes.md#refundlineitemadjustmentrefundpreviousattributes) or null | Amounts refunded back against adjustments withheld by earlier refunds of this line. `adjustment_refunds`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1adjustment_refunds). |
| `adjustments` | Optional | Array of [RefundLineItemAdjustmentPreviousAttributes](../models/RefundLineItemAdjustmentPreviousAttributes.md#refundlineitemadjustmentpreviousattributes) or null | Amounts withheld from this line's refund, such as a restocking fee. `adjustments`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1adjustments). |
| `automatic_refund` | Optional | [RefundLineItemAutomaticRefundPreviousAttributes](../models/RefundLineItemAutomaticRefundPreviousAttributes.md#refundlineitemautomaticrefundpreviousattributes) or null | What Flint calculated for the refunded portion of the line before adjustments. |
| `bundle_id` | Optional | string or null | ID of the bundle the line was sold from. `bundle_id`: [declared alternatives](../models/RefundLineItemAllocationPreviousAttributes.md#refundlineitemallocationpreviousattributesbundle_id). |
| `categories` | Optional | Array of [CategoryReferencePreviousAttributes](../models/CategoryReferencePreviousAttributes.md#categoryreferencepreviousattributes) or null | Catalog categories of the item. `categories`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1categories). |
| `modifiers` | Optional | Array of [RefundLineItemModifierAllocationPreviousAttributes](../models/RefundLineItemModifierAllocationPreviousAttributes.md#refundlineitemmodifierallocationpreviousattributes) or null | The part of the refund that applies to each modifier on the line. `modifiers`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers). |
| `order_id` | Optional | string or null | ID of the order that owns the refunded line item. `order_id`: [declared alternatives](../models/RefundLineItemAllocationPreviousAttributes.md#refundlineitemallocationpreviousattributesorder_id). |
| `order_line_item_id` | Optional | string or null | ID of the order line item this allocation refunded. `order_line_item_id`: [declared alternatives](../models/RefundLineItemAllocationPreviousAttributes.md#refundlineitemallocationpreviousattributesorder_line_item_id). |
| `product_id` | Optional | string or null | ID of the catalog product the line was sold from. `product_id`: [declared alternatives](../models/RefundLineItemAllocationPreviousAttributes.md#refundlineitemallocationpreviousattributesproduct_id). |
| `quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. `quantity`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1quantity). |
| `refunded_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Amount refunded for this line: the automatic refund less adjustments, plus any refunds back against earlier adjustments. |
| `selected_options` | Optional | Array of [SelectedProductOptionPreviousAttributes](../models/SelectedProductOptionPreviousAttributes.md#selectedproductoptionpreviousattributes) or null | Variant options selected for the item, such as size and color. `selected_options`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1selected_options). |
| `sku` | Optional | string or null | SKU of the item as sold. `sku`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1sku). |
| `source_type` | Optional | string or null | Whether the line was sold as a catalog `variant` or a `bundle`. Values: `"variant"`, `"bundle"`. `source_type`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1source_type). |
| `tax_breakdown_refunds` | Optional | Array of [RefundTaxBreakdownRefundPreviousAttributes](../models/RefundTaxBreakdownRefundPreviousAttributes.md#refundtaxbreakdownrefundpreviousattributes) or null | Tax reversed for each jurisdiction on this line. `tax_breakdown_refunds`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1tax_breakdown_refunds). |
| `tax_refund_mode` | Optional | string or null | Whether Flint calculated the tax refunded (`automatic`) or you set it (`explicit`). Values: `"automatic"`, `"explicit"`. `tax_refund_mode`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1tax_refund_mode). |
| `variant_id` | Optional | string or null | ID of the catalog variant the line was sold from. `variant_id`: [declared alternatives](../models/RefundLineItemAllocationPreviousAttributes.md#refundlineitemallocationpreviousattributesvariant_id). |

### RefundLineItemAllocationPreviousAttributes.adjustment_refunds

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustment_refunds](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1adjustment_refunds).

### RefundLineItemAllocationPreviousAttributes.adjustments

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustments](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1adjustments).

### RefundLineItemAllocationPreviousAttributes.bundle_id

### RefundLineItemAllocationPreviousAttributes.bundle_id variant 1

anyOf variant 1: ID of the bundle the line was sold from..

- Value shape: string. ID of the bundle the line was sold from. 

### RefundLineItemAllocationPreviousAttributes.bundle_id variant 2

anyOf variant 2.

- Value shape: null. ID of the bundle the line was sold from. 

### RefundLineItemAllocationPreviousAttributes.categories

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.categories](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1categories).

### RefundLineItemAllocationPreviousAttributes.modifiers

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers).

### RefundLineItemAllocationPreviousAttributes.order_id

### RefundLineItemAllocationPreviousAttributes.order_id variant 1

anyOf variant 1: ID of the order that owns the refunded line item..

- Value shape: string. ID of the order that owns the refunded line item. 

### RefundLineItemAllocationPreviousAttributes.order_id variant 2

anyOf variant 2.

- Value shape: null. ID of the order that owns the refunded line item. 

### RefundLineItemAllocationPreviousAttributes.order_line_item_id

### RefundLineItemAllocationPreviousAttributes.order_line_item_id variant 1

anyOf variant 1: ID of the order line item this allocation refunded..

- Value shape: string. ID of the order line item this allocation refunded. 

### RefundLineItemAllocationPreviousAttributes.order_line_item_id variant 2

anyOf variant 2.

- Value shape: null. ID of the order line item this allocation refunded. 

### RefundLineItemAllocationPreviousAttributes.product_id

### RefundLineItemAllocationPreviousAttributes.product_id variant 1

anyOf variant 1: ID of the catalog product the line was sold from..

- Value shape: string. ID of the catalog product the line was sold from. 

### RefundLineItemAllocationPreviousAttributes.product_id variant 2

anyOf variant 2.

- Value shape: null. ID of the catalog product the line was sold from. 

### RefundLineItemAllocationPreviousAttributes.quantity

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.quantity](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1quantity).

### RefundLineItemAllocationPreviousAttributes.selected_options

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1selected_options).

### RefundLineItemAllocationPreviousAttributes.sku

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.sku](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1sku).

### RefundLineItemAllocationPreviousAttributes.source_type

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.source_type](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1source_type).

### RefundLineItemAllocationPreviousAttributes.tax_breakdown_refunds

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.tax_breakdown_refunds](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1tax_breakdown_refunds).

### RefundLineItemAllocationPreviousAttributes.tax_refund_mode

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.tax_refund_mode](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1tax_refund_mode).

### RefundLineItemAllocationPreviousAttributes.variant_id

### RefundLineItemAllocationPreviousAttributes.variant_id variant 1

anyOf variant 1: ID of the catalog variant the line was sold from..

- Value shape: string. ID of the catalog variant the line was sold from. 

### RefundLineItemAllocationPreviousAttributes.variant_id variant 2

anyOf variant 2.

- Value shape: null. ID of the catalog variant the line was sold from. 

