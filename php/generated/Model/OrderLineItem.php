<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $backordered_quantity Tracked line units waiting for stock. Always 0 when none are backordered. Whole-number quantity; fractional quantities are not supported.
 * @property-read \Flint\Model\Money $base_subtotal_money Unit price multiplied by quantity, before modifiers, discounts, and tax.
 * @property-read list<\Flint\Model\BundleComponent> $bundle_components Components fixed when the bundle line was added. The line takes their shared taxability and tax category; all component variants must share both stored values. An unset category equals only another unset category.
 * @property-read string|null $bundle_id ID of the bundle the line was sold from.
 * @property-read \Flint\Model\CatalogPricing|null $catalog_pricing Price source and applied quantity break frozen for a catalog variant line. Omitted for older lines, custom lines, and bundles.
 * @property-read list<\Flint\Model\CategoryReference> $categories Catalog categories of the item.
 * @property-read string|null $description Description of the item as sold.
 * @property-read string|null $digital_delivery_url The variant's digital delivery link when this line was created. Merchant credentials always receive it. Checkout and Account order reads receive it once the order is paid in full. It is null before then, after the line or order is fully refunded, or if a lost dispute leaves the order underpaid. Buyer mutation replays return null. Null when the line was sold without a link.
 * @property-read \Flint\Model\Money $discount_money Discount value allocated to this line item.
 * @property-read string|null $expected_ship_date Expected calendar ship date in YYYY-MM-DD format, shown once a delivery or payment hold exists. Null when no hold exists yet, or when neither a future copied release_date nor the inventory item supplies an applicable date. A future copied release_date takes precedence even when physical stock covers every unit; otherwise the inventory item's expected ship date applies only to backordered units when it is today or later in the merchant's timezone. Past item dates are omitted and never frozen. The estimate may change before payment and freezes at settlement. Thereafter only a paid-line PATCH changes or clears it; allocation preserves it. Null or past dates add no delay. Earlier fulfillment is permitted.
 * @property-read list<\Flint\Model\OrderLineItemFulfillmentQuantities>|null $fulfillment_quantities Current quantities for each required fulfillment obligation: one entry for a single item or one per bundle component that requires fulfillment. Quantities use line units for single items and component units for bundles. required_quantity equals unassigned_quantity + assigned_quantity + fulfilled_quantity + canceled_quantity + failed_quantity + removed_quantity. Omitted when the line needs no fulfillment or the order's obligations cannot be computed, including older lines without recorded requirements.
 * @property-read \Flint\Model\OrderLineItemFulfillmentRequirements|null $fulfillment_requirements Fulfillment requirements fixed when the line item was created. direct describes a single item; components describes each bundle component. Omitted for older line items without recorded requirements.
 * @property-read \Flint\Model\GiftCardPurchaseSnapshot|null $gift_card_purchase Gift card details for a gift card purchase line.
 * @property-read \Flint\Model\Image|null $image Image of the item as sold.
 * @property-read \Flint\Model\LineItemInventorySnapshot|null $inventory_snapshot Whether the line tracks inventory, and the inventory demands fixed when the line was added. `null` when no inventory snapshot was recorded for the line.
 * @property-read int $license_key_quantity Number of license keys promised by this line. The count is a whole number because fractional quantities are not supported. A variant that issues keys contributes one key per unit. For a bundle line, multiply the line quantity by each key-issuing component's quantity and add the results. Includes keys for a subscription started by this line. Renewal lines report 0. Refunds do not reduce this count. Keys arrive asynchronously after payment, so they may not exist yet when order.paid arrives.
 * @property-read array<string, string>|null $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read \Flint\Model\Money $modifier_total_money Sum of the line item's modifier totals.
 * @property-read list<\Flint\Model\OrderLineItemModifier> $modifiers Modifiers selected on the line, with their prices.
 * @property-read string $name Name of the item as sold.
 * @property-read string|null $order_edit_id The edit that added this line. Null when the line was not added by an order edit.
 * @property-read string $order_id Order that owns this record or its referenced line item and charge.
 * @property-read string $order_line_item_id Unique identifier for this order line item, prefixed `li_`.
 * @property-read string|null $payment_link_line_item_key The `key` of the payment link line item this line was created from. Match order lines to the link's line items with it instead of by name. Flint sets it when checkout starts and it never changes; metadata updates don't affect it. `null` when the line didn't come from a payment link line item: the order didn't come from a payment link, the line was added to the order later, or the line came from a subscription plan through a subscription signup link.
 * @property-read string|null $product_id ID of the catalog product the item was sold from. Required whenever variant_id is present. Absent on bundle and custom lines, which have no parent product.
 * @property-read 'physical'|'service'|'fee'|'digital'|'gift_card'|null|string|null $product_type Product classification frozen on this line. Null when the line is unclassified. Custom lines accept physical, digital, service, or fee; catalog lines use the product's type when added. Unclassified non-goods lines keep ACH debit unavailable. Issued invoices retain their frozen classification; void and reissue to change it.
 * @property-read list<\Flint\Model\PurchasedGiftCard> $purchased_gift_cards Masked card identities for fully funded units of this purchase line. Partial consideration does not issue a card.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read \Flint\Model\OrderLineItemRefundable $refundable Remaining quantity and components for an ID-only line refund target. Accounts for original-tender capacity, reversals, accepted refunds, and whole-value edit reservations, including credit transferred to added lines and pending or retryable failed edit refunds. All values are zero when exhausted. Refund eligibility is checked again on submission.
 * @property-read \Flint\Model\Money $refunded_money Amount of this line already refunded.
 * @property-read int $refunded_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read string|null $release_date Future release date copied when the line was created, in YYYY-MM-DD format. Null when the line is not a pre-order. Earlier fulfillment is permitted.
 * @property-read int $removed_quantity Whole-number quantity; fractional quantities are not supported. Whole line units removed by paid-order edits. For bundles, each removed line unit removes all of its component units. The original quantity and pricing remain the sale record; refunds are tracked separately.
 * @property-read list<\Flint\Model\SelectedProductOption> $selected_options Variant options selected for the item, such as size and color.
 * @property-read string|null $sku SKU of the item as sold.
 * @property-read \Flint\Model\SubscribedLine|null $subscription Recurring offer and cadence frozen for this line at signup.
 * @property-read string|null $subscription_id Subscription created for this line after the order is paid.
 * @property-read \Flint\Model\OrderLineSubscriptionOfferSummary|null $subscription_offer Applicable active offer for a one-time line, or the offer terms frozen for a subscribed line.
 * @property-read \Flint\Model\Money $subtotal_money Base subtotal plus modifier total, before discounts and tax.
 * @property-read \Flint\Model\OrderCalculatedLineItemTax|null $tax How tax was calculated for this line item.
 * @property-read \Flint\Model\Money $tax_money Tax calculated for this line item, including any tax already included in its price.
 * @property-read \Flint\Model\Money $total_money Subtotal minus discounts, plus tax that is not already included in the price.
 * @property-read 'variant'|'bundle'|'custom'|string $type Whether the line was sold from a catalog variant, a bundle, or a custom item.
 * @property-read \Flint\Model\Dimensions|null $unit_dimensions Dimensions of one unit fixed when the line was created. Omitted when unknown and for bundle lines.
 * @property-read \Flint\Model\Money $unit_price_money Price of one unit before modifiers, discounts, and tax.
 * @property-read \Flint\Model\Weight|null $unit_weight Weight of one unit fixed when the line was created. Omitted when unknown and for bundle lines.
 * @property-read string|null $variant_id ID of the catalog variant the item was sold from.
 */
class OrderLineItem extends \Flint\FlintObject
{
    protected const FIELDS = ['backordered_quantity', 'base_subtotal_money', 'bundle_components', 'bundle_id', 'catalog_pricing', 'categories', 'description', 'digital_delivery_url', 'discount_money', 'expected_ship_date', 'fulfillment_quantities', 'fulfillment_requirements', 'gift_card_purchase', 'image', 'inventory_snapshot', 'license_key_quantity', 'metadata', 'modifier_total_money', 'modifiers', 'name', 'order_edit_id', 'order_id', 'order_line_item_id', 'payment_link_line_item_key', 'product_id', 'product_type', 'purchased_gift_cards', 'quantity', 'refundable', 'refunded_money', 'refunded_quantity', 'release_date', 'removed_quantity', 'selected_options', 'sku', 'subscription', 'subscription_id', 'subscription_offer', 'subtotal_money', 'tax', 'tax_money', 'total_money', 'type', 'unit_dimensions', 'unit_price_money', 'unit_weight', 'variant_id'];
    protected const TYPES = [
        'base_subtotal_money' => \Flint\Model\Money::class,
        'bundle_components' => [\Flint\Model\BundleComponent::class],
        'catalog_pricing' => \Flint\Model\CatalogPricing::class,
        'categories' => [\Flint\Model\CategoryReference::class],
        'discount_money' => \Flint\Model\Money::class,
        'fulfillment_quantities' => [\Flint\Model\OrderLineItemFulfillmentQuantities::class],
        'fulfillment_requirements' => \Flint\Model\OrderLineItemFulfillmentRequirements::class,
        'gift_card_purchase' => \Flint\Model\GiftCardPurchaseSnapshot::class,
        'image' => \Flint\Model\Image::class,
        'inventory_snapshot' => \Flint\Model\LineItemInventorySnapshot::class,
        'metadata' => ['*' => null],
        'modifier_total_money' => \Flint\Model\Money::class,
        'modifiers' => [\Flint\Model\OrderLineItemModifier::class],
        'purchased_gift_cards' => [\Flint\Model\PurchasedGiftCard::class],
        'refundable' => \Flint\Model\OrderLineItemRefundable::class,
        'refunded_money' => \Flint\Model\Money::class,
        'selected_options' => [\Flint\Model\SelectedProductOption::class],
        'subscription' => \Flint\Model\SubscribedLine::class,
        'subscription_offer' => \Flint\Model\OrderLineSubscriptionOfferSummary::class,
        'subtotal_money' => \Flint\Model\Money::class,
        'tax' => \Flint\Model\OrderCalculatedLineItemTax::class,
        'tax_money' => \Flint\Model\Money::class,
        'total_money' => \Flint\Model\Money::class,
        'unit_dimensions' => \Flint\Model\Dimensions::class,
        'unit_price_money' => \Flint\Model\Money::class,
        'unit_weight' => \Flint\Model\Weight::class,
    ] + parent::TYPES;
}
