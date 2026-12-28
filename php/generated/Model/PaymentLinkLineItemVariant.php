<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool|null $allow_quantity_adjustment Whether the buyer can change the quantity in checkout.
 * @property-read bool|null $allow_unit_price_adjustment Whether the buyer sets the unit price. Only `custom_variable` lines allow it.
 * @property-read string|null $bundle_id ID of the catalog bundle a `bundle` line sells.
 * @property-read string|null $default_variant_id Variant selected when the page opens and used at resolve when the buyer omits a selection. Must be in variant_ids. Omit it to require a buyer selection.
 * @property-read string|null $description Description of an ad hoc line item.
 * @property-read \Flint\Model\InventoryAvailability|null $inventory_availability Current stock in purchase units for a fixed variant or bundle on merchant reads. Omitted for event tiers, ad hoc and variant choice lines, and when stock could not be read.
 * @property-read bool $is_catalog_item_unavailable True when the referenced variant or bundle cannot be sold, or no listed variant in variant_ids can be sold in the line currency. Always false on ad hoc line items.
 * @property-read bool|null $is_sold_out True when event capacity or catalog stock cannot supply the line minimum. For a choice line, true when every offered variant is sold out.
 * @property-read string|null $key Keys the resolve override maps. Stable line item key used in checkout overrides. Must not have leading or trailing whitespace. Assigned as line_item_1, line_item_2, and so on when omitted, skipping numbers already used by explicit keys; retained for an existing line item when omitted on update.
 * @property-read int|null $max_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int|null $max_total_quantity Optional whole-number admission capacity across all orders for an event tier; fractional quantities are not supported. Must be at least 1 and cannot exceed event_config.max_total_quantity when the event is capped. Omit for no tier cap; omitting it in a line_items replacement removes an existing cap.
 * @property-read \Flint\Model\Money|null $max_unit_price_money Highest unit price the buyer can enter when `allow_unit_price_adjustment` is true. Must be greater than zero and greater than or equal to min_unit_price_money. Omit for no maximum.
 * @property-read int|null $min_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read \Flint\Model\Money|null $min_unit_price_money Lowest unit price the buyer can enter when `allow_unit_price_adjustment` is true.
 * @property-read string|null $name Name of an ad hoc line item. Catalog lines take the catalog name.
 * @property-read string $payment_link_line_item_id Unique identifier for this payment link line item, prefixed `plli_`.
 * @property-read string|null $product_id Parent catalog context only. The product that the variants in variant_ids belong to. Present only on buyer choice lines; refused on input.
 * @property-read 'physical'|'service'|'fee'|'digital'|'gift_card'|null|string|null $product_type Classification configured on a custom line for ACH debit. Null when unclassified or catalog-backed; catalog lines get their product classification when checkout starts.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int|null $remaining_quantity For an event tier, the whole number of admissions left after sales and payment holds, limited by both the tier and event caps. Omitted when neither cap applies. The count uses whole admissions because fractional quantities are not supported.
 * @property-read string|null $resolved_name Current catalog name of the referenced variant or bundle, or the product name for variant_ids lines. A variant reads as the product name, plus the variant name when the variant is a named option combination. This is the catalog value at read time, not a stored snapshot: checkout resolves it again when a buyer opens the link. Absent on ad-hoc line items and when the catalog object no longer exists.
 * @property-read \Flint\Model\ProductPriceRange|null $resolved_price_range Current lowest and highest catalog unit prices among listed variants that can be sold in the line currency. Computed at read time, not stored. Omitted when no listed variant can be sold.
 * @property-read \Flint\Model\Money|null $resolved_unit_price_money Current catalog unit price of the referenced variant or bundle. For a fixed variant this is the base price that applies below the first quantity price break. This is the catalog value at read time, not a stored snapshot: checkout resolves the price again when a buyer opens the link, so the amount a buyer pays can differ. Absent on ad-hoc line items, variant_ids lines, and when the catalog object no longer exists.
 * @property-read list<\Flint\Model\Money>|null $suggested_unit_price_money_options Unit prices offered as one-tap choices when the buyer sets the price. Use the same currency for the price, bounds, and suggested prices.
 * @property-read \Flint\Model\OrderLineItemTax|null $tax Tax settings for an ad hoc line item. Catalog lines use the catalog's.
 * @property-read 'variant' $type
 * @property-read \Flint\Model\Money|null $unit_price_money Price of one unit of a `custom_fixed` line item.
 * @property-read string|null $variant_id ID of the catalog variant a `variant` line sells.
 * @property-read list<string>|null $variant_ids Variant IDs buyers may choose from, in the order offered. Contains 1 to 100 unique, active, sellable variants of one product in one currency. Available only on standard payment links. Mutually exclusive with variant_id, bundle_id, and ad hoc line item fields.
 */
class PaymentLinkLineItemVariant extends \Flint\FlintObject
{
    protected const FIELDS = ['allow_quantity_adjustment', 'allow_unit_price_adjustment', 'bundle_id', 'default_variant_id', 'description', 'inventory_availability', 'is_catalog_item_unavailable', 'is_sold_out', 'key', 'max_quantity', 'max_total_quantity', 'max_unit_price_money', 'min_quantity', 'min_unit_price_money', 'name', 'payment_link_line_item_id', 'product_id', 'product_type', 'quantity', 'remaining_quantity', 'resolved_name', 'resolved_price_range', 'resolved_unit_price_money', 'suggested_unit_price_money_options', 'tax', 'type', 'unit_price_money', 'variant_id', 'variant_ids'];
    protected const TYPES = [
        'inventory_availability' => \Flint\Model\InventoryAvailability::class,
        'max_unit_price_money' => \Flint\Model\Money::class,
        'min_unit_price_money' => \Flint\Model\Money::class,
        'resolved_price_range' => \Flint\Model\ProductPriceRange::class,
        'resolved_unit_price_money' => \Flint\Model\Money::class,
        'suggested_unit_price_money_options' => [\Flint\Model\Money::class],
        'tax' => \Flint\Model\OrderLineItemTax::class,
        'unit_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
