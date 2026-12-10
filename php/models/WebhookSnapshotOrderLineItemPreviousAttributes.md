[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## WebhookSnapshotOrderLineItemPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `backordered_quantity` | Optional | integer or null | Tracked line units waiting for stock. Always 0 when none are backordered. Whole-number quantity; fractional quantities are not supported. `backordered_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1backordered_quantity). |
| `base_subtotal_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Unit price multiplied by quantity, before modifiers, discounts, and tax. |
| `bundle_components` | Optional | Array of [BundleComponentPreviousAttributes](../models/BundleComponentPreviousAttributes.md#bundlecomponentpreviousattributes) or null | Components fixed when the bundle line was added. The line takes their shared taxability and tax category; all component variants must share both stored values. An unset category equals only another unset category. `bundle_components`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components). |
| `bundle_id` | Optional | string or null | ID of the bundle the line was sold from. `bundle_id`: [declared alternatives](../models/RefundLineItemAllocationPreviousAttributes.md#refundlineitemallocationpreviousattributesbundle_id). |
| `catalog_pricing` | Optional | [CatalogPricingPreviousAttributes](../models/CatalogPricingPreviousAttributes.md#catalogpricingpreviousattributes) or null | Price source and applied quantity break frozen for a catalog variant line. Omitted for older lines, custom lines, and bundles. `catalog_pricing`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1catalog_pricing). |
| `categories` | Optional | Array of [CategoryReferencePreviousAttributes](../models/CategoryReferencePreviousAttributes.md#categoryreferencepreviousattributes) or null | Catalog categories of the item. `categories`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1categories). |
| `description` | Optional | string or null | Description of the item as sold. `description`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1description). |
| `digital_delivery_url` | Optional | string or null | The variant's digital delivery link when this line was created. Merchant credentials always receive it. Checkout and Account order reads receive it once the order is paid in full. It is null before then, after the line or order is fully refunded, or if a lost dispute leaves the order underpaid. Buyer mutation replays return null. Null when the line was sold without a link. `digital_delivery_url`: [declared alternatives](../models/WebhookSnapshotOrderLineItemPreviousAttributes.md#webhooksnapshotorderlineitempreviousattributesdigital_delivery_url). |
| `discount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Discount value allocated to this line item. |
| `expected_ship_date` | Optional | string or null | Expected calendar ship date in YYYY-MM-DD format, shown once a delivery or payment hold exists. Null when no hold exists yet, or when neither a future copied release_date nor the inventory item supplies an applicable date. A future copied release_date takes precedence even when physical stock covers every unit; otherwise the inventory item's expected ship date applies only to backordered units when it is today or later in the merchant's timezone. Past item dates are omitted and never frozen. The estimate may change before payment and freezes at settlement. Thereafter only a paid-line PATCH changes or clears it; allocation preserves it. Null or past dates add no delay. Earlier fulfillment is permitted. `expected_ship_date`: [declared alternatives](../models/WebhookSnapshotOrderLineItemPreviousAttributes.md#webhooksnapshotorderlineitempreviousattributesexpected_ship_date). |
| `fulfillment_quantities` | Optional | Array of [OrderLineItemFulfillmentQuantitiesPreviousAttributes](../models/OrderLineItemFulfillmentQuantitiesPreviousAttributes.md#orderlineitemfulfillmentquantitiespreviousattributes) or null | Current quantities for each required fulfillment obligation: one entry for a single item or one per bundle component that requires fulfillment. Quantities use line units for single items and component units for bundles. required_quantity equals unassigned_quantity + assigned_quantity + fulfilled_quantity + canceled_quantity + failed_quantity + removed_quantity. Omitted when the line needs no fulfillment or the order's obligations cannot be computed, including older lines without recorded requirements. `fulfillment_quantities`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities). |
| `fulfillment_requirements` | Optional | [OrderLineItemFulfillmentRequirementsPreviousAttributes](../models/OrderLineItemFulfillmentRequirementsPreviousAttributes.md#orderlineitemfulfillmentrequirementspreviousattributes) or null | Fulfillment requirements fixed when the line item was created. direct describes a single item; components describes each bundle component. Omitted for older line items without recorded requirements. |
| `gift_card_purchase` | Optional | [GiftCardPurchaseSnapshotPreviousAttributes](../models/GiftCardPurchaseSnapshotPreviousAttributes.md#giftcardpurchasesnapshotpreviousattributes) or null | Gift card details for a gift card purchase line. |
| `image` | Optional | [ImagePreviousAttributes](../models/ImagePreviousAttributes.md#imagepreviousattributes) or null | Image of the item as sold. |
| `inventory_snapshot` | Optional | [LineItemInventorySnapshotPreviousAttributes](../models/LineItemInventorySnapshotPreviousAttributes.md#lineiteminventorysnapshotpreviousattributes) or null | Whether the line tracks inventory, and the inventory demands fixed when the line was added. `null` when no inventory snapshot was recorded for the line. |
| `license_key_quantity` | Optional | integer or null | Number of license keys promised by this line. The count is a whole number because fractional quantities are not supported. A variant that issues keys contributes one key per unit. For a bundle line, multiply the line quantity by each key-issuing component's quantity and add the results. Includes keys for a subscription started by this line. Renewal lines report 0. Refunds do not reduce this count. Keys arrive asynchronously after payment, so they may not exist yet when order.paid arrives. `license_key_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1license_key_quantity). |
| `metadata` | Optional | Map of string or null | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. `metadata`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesmetadata). |
| `modifier_total_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Sum of the line item's modifier totals. |
| `modifiers` | Optional | Array of [OrderLineItemModifierPreviousAttributes](../models/OrderLineItemModifierPreviousAttributes.md#orderlineitemmodifierpreviousattributes) or null | Modifiers selected on the line, with their prices. `modifiers`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1modifiers). |
| `name` | Optional | string or null | Name of the item as sold. `name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1name). |
| `order_edit_id` | Optional | string or null | The edit that added this line. Null when the line was not added by an order edit. `order_edit_id`: [declared alternatives](../models/WebhookSnapshotOrderLineItemPreviousAttributes.md#webhooksnapshotorderlineitempreviousattributesorder_edit_id). |
| `order_id` | Optional | string or null | Order that owns this record or its referenced line item and charge. `order_id`: [declared alternatives](../models/WebhookSnapshotOrderLineItemPreviousAttributes.md#webhooksnapshotorderlineitempreviousattributesorder_id). |
| `order_line_item_id` | Optional | string or null | Unique identifier for this order line item, prefixed `li_`. `order_line_item_id`: [declared alternatives](../models/WebhookSnapshotOrderLineItemPreviousAttributes.md#webhooksnapshotorderlineitempreviousattributesorder_line_item_id). |
| `payment_link_line_item_key` | Optional | string or null | The `key` of the payment link line item this line was created from. Match order lines to the link's line items with it instead of by name. Flint sets it when checkout starts and it never changes; metadata updates don't affect it. `null` when the line didn't come from a payment link line item: the order didn't come from a payment link, the line was added to the order later, or the line came from a subscription plan through a subscription signup link. `payment_link_line_item_key`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1payment_link_line_item_key). |
| `product_id` | Optional | string or null | ID of the catalog product the item was sold from. Required whenever variant_id is present. Absent on bundle and custom lines, which have no parent product. `product_id`: [declared alternatives](../models/WebhookSnapshotOrderLineItemPreviousAttributes.md#webhooksnapshotorderlineitempreviousattributesproduct_id). |
| `product_type` | Optional | string or null | Product classification frozen on this line. Null when the line is unclassified. Custom lines accept physical, digital, service, or fee; catalog lines use the product's type when added. Unclassified non-goods lines keep ACH debit unavailable. Issued invoices retain their frozen classification; void and reissue to change it. Values: `"physical"`, `"service"`, `"fee"`, `"digital"`, `"gift_card"`, `null`. `product_type`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1product_type). |
| `purchased_gift_cards` | Optional | Array of [PurchasedGiftCardPreviousAttributes](../models/PurchasedGiftCardPreviousAttributes.md#purchasedgiftcardpreviousattributes) or null | Masked card identities for fully funded units of this purchase line. Partial consideration does not issue a card. `purchased_gift_cards`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1purchased_gift_cards). |
| `quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. `quantity`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1quantity). |
| `refundable` | Optional | [OrderLineItemRefundablePreviousAttributes](../models/OrderLineItemRefundablePreviousAttributes.md#orderlineitemrefundablepreviousattributes) or null | Remaining quantity and components for an ID-only line refund target. Accounts for original-tender capacity, reversals, accepted refunds, and whole-value edit reservations, including credit transferred to added lines and pending or retryable failed edit refunds. All values are zero when exhausted. Refund eligibility is checked again on submission. |
| `refunded_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Amount of this line already refunded. |
| `refunded_quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. `refunded_quantity`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1quantity). |
| `release_date` | Optional | string or null | Future release date copied when the line was created, in YYYY-MM-DD format. Null when the line is not a pre-order. Earlier fulfillment is permitted. `release_date`: [declared alternatives](../models/WebhookSnapshotOrderLineItemPreviousAttributes.md#webhooksnapshotorderlineitempreviousattributesrelease_date). |
| `removed_quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. Whole line units removed by paid-order edits. For bundles, each removed line unit removes all of its component units. The original quantity and pricing remain the sale record; refunds are tracked separately. `removed_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1removed_quantity). |
| `selected_options` | Optional | Array of [SelectedProductOptionPreviousAttributes](../models/SelectedProductOptionPreviousAttributes.md#selectedproductoptionpreviousattributes) or null | Variant options selected for the item, such as size and color. `selected_options`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1selected_options). |
| `sku` | Optional | string or null | SKU of the item as sold. `sku`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1sku). |
| `subscription` | Optional | [SubscribedLinePreviousAttributes](../models/SubscribedLinePreviousAttributes.md#subscribedlinepreviousattributes) or null | Recurring offer and cadence frozen for this line at signup. `subscription`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1subscription). |
| `subscription_id` | Optional | string or null | Subscription created for this line after the order is paid. `subscription_id`: [declared alternatives](../models/WebhookSnapshotOrderLineItemPreviousAttributes.md#webhooksnapshotorderlineitempreviousattributessubscription_id). |
| `subscription_offer` | Optional | [OrderLineSubscriptionOfferSummaryPreviousAttributes](../models/OrderLineSubscriptionOfferSummaryPreviousAttributes.md#orderlinesubscriptionoffersummarypreviousattributes) or null | Applicable active offer for a one-time line, or the offer terms frozen for a subscribed line. `subscription_offer`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1subscription_offer). |
| `subtotal_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Base subtotal plus modifier total, before discounts and tax. |
| `tax` | Optional | [OrderCalculatedLineItemTaxPreviousAttributes](../models/OrderCalculatedLineItemTaxPreviousAttributes.md#ordercalculatedlineitemtaxpreviousattributes) or null | How tax was calculated for this line item. |
| `tax_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Tax calculated for this line item, including any tax already included in its price. |
| `total_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Subtotal minus discounts, plus tax that is not already included in the price. |
| `type` | Optional | string or null | Whether the line was sold from a catalog variant, a bundle, or a custom item. Values: `"variant"`, `"bundle"`, `"custom"`. `type`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1type). |
| `unit_dimensions` | Optional | [DimensionsPreviousAttributes](../models/DimensionsPreviousAttributes.md#dimensionspreviousattributes) or null | Dimensions of one unit fixed when the line was created. Omitted when unknown and for bundle lines. |
| `unit_price_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Price of one unit before modifiers, discounts, and tax. |
| `unit_weight` | Optional | [WeightPreviousAttributes](../models/WeightPreviousAttributes.md#weightpreviousattributes) or null | Weight of one unit fixed when the line was created. Omitted when unknown and for bundle lines. |
| `variant_id` | Optional | string or null | ID of the catalog variant the item was sold from. `variant_id`: [declared alternatives](../models/WebhookSnapshotOrderLineItemPreviousAttributes.md#webhooksnapshotorderlineitempreviousattributesvariant_id). |

### WebhookSnapshotOrderLineItemPreviousAttributes.backordered_quantity

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.backordered_quantity](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1backordered_quantity).

### WebhookSnapshotOrderLineItemPreviousAttributes.bundle_components

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components).

### WebhookSnapshotOrderLineItemPreviousAttributes.bundle_id

Declared alternatives: [RefundLineItemAllocationPreviousAttributes.bundle_id](../models/RefundLineItemAllocationPreviousAttributes.md#refundlineitemallocationpreviousattributesbundle_id).

### WebhookSnapshotOrderLineItemPreviousAttributes.catalog_pricing

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.catalog_pricing](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1catalog_pricing).

### WebhookSnapshotOrderLineItemPreviousAttributes.categories

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.categories](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1categories).

### WebhookSnapshotOrderLineItemPreviousAttributes.description

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.description](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1description).

### WebhookSnapshotOrderLineItemPreviousAttributes.digital_delivery_url

### WebhookSnapshotOrderLineItemPreviousAttributes.digital_delivery_url variant 1

anyOf variant 1: The variant's digital delivery link when this line was created. Merchant credentials always receive it. Checkout and Account order reads receive it once the order is paid in full. It is null before then, after the line or order is fully refunded, or if a lost dispute leaves the order underpaid. Buyer mutation replays return null. Null when the line was sold without a link..

- Value shape: string. The variant's digital delivery link when this line was created. Merchant credentials always receive it. Checkout and Account order reads receive it once the order is paid in full. It is null before then, after the line or order is fully refunded, or if a lost dispute leaves the order underpaid. Buyer mutation replays return null. Null when the line was sold without a link. The variant's digital delivery link when this line was created. Merchant credentials always receive it. Checkout and Account order reads receive it once the order is paid in full. It is null before then, after the line or order is fully refunded, or if a lost dispute leaves the order underpaid. Buyer mutation replays return null. Null when the line was sold without a link. Format: `uri`. maxLength: `2048`. 

### WebhookSnapshotOrderLineItemPreviousAttributes.digital_delivery_url variant 2

anyOf variant 2.

- Value shape: null. The variant's digital delivery link when this line was created. Merchant credentials always receive it. Checkout and Account order reads receive it once the order is paid in full. It is null before then, after the line or order is fully refunded, or if a lost dispute leaves the order underpaid. Buyer mutation replays return null. Null when the line was sold without a link. 

### WebhookSnapshotOrderLineItemPreviousAttributes.expected_ship_date

### WebhookSnapshotOrderLineItemPreviousAttributes.expected_ship_date variant 1

anyOf variant 1: Expected calendar ship date in YYYY-MM-DD format, shown once a delivery or payment hold exists. Null when no hold exists yet, or when neither a future copied release_date nor the inventory item supplies an applicable date. A future copied release_date takes precedence even when physical stock covers every unit; otherwise the inventory item's expected ship date applies only to backordered units when it is today or later in the merchant's timezone. Past item dates are omitted and never frozen. The estimate may change before payment and freezes at settlement. Thereafter only a paid-line PATCH changes or clears it; allocation preserves it. Null or past dates add no delay. Earlier fulfillment is permitted..

- Value shape: string. Expected calendar ship date in YYYY-MM-DD format, shown once a delivery or payment hold exists. Null when no hold exists yet, or when neither a future copied release_date nor the inventory item supplies an applicable date. A future copied release_date takes precedence even when physical stock covers every unit; otherwise the inventory item's expected ship date applies only to backordered units when it is today or later in the merchant's timezone. Past item dates are omitted and never frozen. The estimate may change before payment and freezes at settlement. Thereafter only a paid-line PATCH changes or clears it; allocation preserves it. Null or past dates add no delay. Earlier fulfillment is permitted. Expected calendar ship date in YYYY-MM-DD format, shown once a delivery or payment hold exists. Null when no hold exists yet, or when neither a future copied release_date nor the inventory item supplies an applicable date. A future copied release_date takes precedence even when physical stock covers every unit; otherwise the inventory item's expected ship date applies only to backordered units when it is today or later in the merchant's timezone. Past item dates are omitted and never frozen. The estimate may change before payment and freezes at settlement. Thereafter only a paid-line PATCH changes or clears it; allocation preserves it. Null or past dates add no delay. Earlier fulfillment is permitted. Format: `date`. 

### WebhookSnapshotOrderLineItemPreviousAttributes.expected_ship_date variant 2

anyOf variant 2.

- Value shape: null. Expected calendar ship date in YYYY-MM-DD format, shown once a delivery or payment hold exists. Null when no hold exists yet, or when neither a future copied release_date nor the inventory item supplies an applicable date. A future copied release_date takes precedence even when physical stock covers every unit; otherwise the inventory item's expected ship date applies only to backordered units when it is today or later in the merchant's timezone. Past item dates are omitted and never frozen. The estimate may change before payment and freezes at settlement. Thereafter only a paid-line PATCH changes or clears it; allocation preserves it. Null or past dates add no delay. Earlier fulfillment is permitted. 

### WebhookSnapshotOrderLineItemPreviousAttributes.fulfillment_quantities

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities).

### WebhookSnapshotOrderLineItemPreviousAttributes.license_key_quantity

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.license_key_quantity](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1license_key_quantity).

### WebhookSnapshotOrderLineItemPreviousAttributes.metadata

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.metadata](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesmetadata).

### WebhookSnapshotOrderLineItemPreviousAttributes.modifiers

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.modifiers](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1modifiers).

### WebhookSnapshotOrderLineItemPreviousAttributes.name

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.name](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1name).

### WebhookSnapshotOrderLineItemPreviousAttributes.order_edit_id

### WebhookSnapshotOrderLineItemPreviousAttributes.order_edit_id variant 1

anyOf variant 1: The edit that added this line. Null when the line was not added by an order edit..

- Value shape: string. The edit that added this line. Null when the line was not added by an order edit. 

### WebhookSnapshotOrderLineItemPreviousAttributes.order_edit_id variant 2

anyOf variant 2.

- Value shape: null. The edit that added this line. Null when the line was not added by an order edit. 

### WebhookSnapshotOrderLineItemPreviousAttributes.order_id

### WebhookSnapshotOrderLineItemPreviousAttributes.order_id variant 1

anyOf variant 1: Order that owns this record or its referenced line item and charge..

- Value shape: string. Order that owns this record or its referenced line item and charge. 

### WebhookSnapshotOrderLineItemPreviousAttributes.order_id variant 2

anyOf variant 2.

- Value shape: null. Order that owns this record or its referenced line item and charge. 

### WebhookSnapshotOrderLineItemPreviousAttributes.order_line_item_id

### WebhookSnapshotOrderLineItemPreviousAttributes.order_line_item_id variant 1

anyOf variant 1: Unique identifier for this order line item, prefixed `li_`..

- Value shape: string. Unique identifier for this order line item, prefixed `li_`. 

### WebhookSnapshotOrderLineItemPreviousAttributes.order_line_item_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this order line item, prefixed `li_`. 

### WebhookSnapshotOrderLineItemPreviousAttributes.payment_link_line_item_key

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.payment_link_line_item_key](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1payment_link_line_item_key).

### WebhookSnapshotOrderLineItemPreviousAttributes.product_id

### WebhookSnapshotOrderLineItemPreviousAttributes.product_id variant 1

anyOf variant 1: ID of the catalog product the item was sold from. Required whenever variant_id is present. Absent on bundle and custom lines, which have no parent product..

- Value shape: string. ID of the catalog product the item was sold from. Required whenever variant_id is present. Absent on bundle and custom lines, which have no parent product. 

### WebhookSnapshotOrderLineItemPreviousAttributes.product_id variant 2

anyOf variant 2.

- Value shape: null. ID of the catalog product the item was sold from. Required whenever variant_id is present. Absent on bundle and custom lines, which have no parent product. 

### WebhookSnapshotOrderLineItemPreviousAttributes.product_type

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.product_type](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1product_type).

### WebhookSnapshotOrderLineItemPreviousAttributes.purchased_gift_cards

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1purchased_gift_cards).

### WebhookSnapshotOrderLineItemPreviousAttributes.quantity

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.quantity](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1quantity).

### WebhookSnapshotOrderLineItemPreviousAttributes.refunded_quantity

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.quantity](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1quantity).

### WebhookSnapshotOrderLineItemPreviousAttributes.release_date

### WebhookSnapshotOrderLineItemPreviousAttributes.release_date variant 1

anyOf variant 1: Future release date copied when the line was created, in YYYY-MM-DD format. Null when the line is not a pre-order. Earlier fulfillment is permitted..

- Value shape: string. Future release date copied when the line was created, in YYYY-MM-DD format. Null when the line is not a pre-order. Earlier fulfillment is permitted. Future release date copied when the line was created, in YYYY-MM-DD format. Null when the line is not a pre-order. Earlier fulfillment is permitted. Format: `date`. 

### WebhookSnapshotOrderLineItemPreviousAttributes.release_date variant 2

anyOf variant 2.

- Value shape: null. Future release date copied when the line was created, in YYYY-MM-DD format. Null when the line is not a pre-order. Earlier fulfillment is permitted. 

### WebhookSnapshotOrderLineItemPreviousAttributes.removed_quantity

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.removed_quantity](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1removed_quantity).

### WebhookSnapshotOrderLineItemPreviousAttributes.selected_options

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1selected_options).

### WebhookSnapshotOrderLineItemPreviousAttributes.sku

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.sku](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1sku).

### WebhookSnapshotOrderLineItemPreviousAttributes.subscription

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1subscription).

### WebhookSnapshotOrderLineItemPreviousAttributes.subscription_id

### WebhookSnapshotOrderLineItemPreviousAttributes.subscription_id variant 1

anyOf variant 1: Subscription created for this line after the order is paid..

- Value shape: string. Subscription created for this line after the order is paid. 

### WebhookSnapshotOrderLineItemPreviousAttributes.subscription_id variant 2

anyOf variant 2.

- Value shape: null. Subscription created for this line after the order is paid. 

### WebhookSnapshotOrderLineItemPreviousAttributes.subscription_offer

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription_offer](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1subscription_offer).

### WebhookSnapshotOrderLineItemPreviousAttributes.type

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.type](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1type).

### WebhookSnapshotOrderLineItemPreviousAttributes.variant_id

### WebhookSnapshotOrderLineItemPreviousAttributes.variant_id variant 1

anyOf variant 1: ID of the catalog variant the item was sold from..

- Value shape: string. ID of the catalog variant the item was sold from. 

### WebhookSnapshotOrderLineItemPreviousAttributes.variant_id variant 2

anyOf variant 2.

- Value shape: null. ID of the catalog variant the item was sold from. 

