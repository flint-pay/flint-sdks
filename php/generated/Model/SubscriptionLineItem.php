<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $allow_quantity_adjustment Whether the frozen terms allow the buyer to adjust this line quantity.
 * @property-read \Flint\Model\Money $base_subtotal_money Unit price multiplied by this line's `quantity`, before modifiers, discounts, and tax.
 * @property-read list<\Flint\Model\BundleComponent>|null $bundle_components Components of a bundle line, recorded when the line joined the subscription.
 * @property-read string|null $bundle_id ID of the bundle the line bills. Present on `bundle` lines.
 * @property-read list<\Flint\Model\CategoryReference>|null $categories Catalog categories of the item, recorded when the line joined the subscription.
 * @property-read string|null $description Description of the item, recorded when the line joined the subscription. Omitted when none was recorded.
 * @property-read \Flint\Model\Image|null $image Image of the item, recorded when the line joined the subscription.
 * @property-read int|null $max_quantity Maximum buyer quantity, defaulting to 9999 when no bound was recorded. Merchants may set any quantity from 1 to 9999. Whole-number quantity; fractional quantities are not supported.
 * @property-read int|null $min_quantity Minimum buyer quantity, defaulting to 1 when no bound was recorded. Whole-number quantity; fractional quantities are not supported.
 * @property-read \Flint\Model\Money $modifier_total_money Sum of the line's modifier totals.
 * @property-read list<\Flint\Model\OrderLineItemModifier>|null $modifiers Modifiers selected on the line, with their prices.
 * @property-read string $name Name of the item, recorded when the line joined the subscription. Later catalog edits don't change it.
 * @property-read string|null $product_id ID of the catalog product the item was sold from. Required whenever variant_id is present. Absent on bundle and custom lines, which have no parent product.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read list<\Flint\Model\SelectedProductOption>|null $selected_options Variant options selected for the item, such as size and color.
 * @property-read string|null $sku SKU of the item, recorded when the line joined the subscription. Omitted when the item has none.
 * @property-read string $subscription_id Subscription that owns this line, including frozen lines in a scheduled plan change.
 * @property-read string|null $subscription_line_item_id Unique identifier for this subscription line item, prefixed `sli_`.
 * @property-read string|null $subscription_offer_id ID of the subscription offer the line was bought under. Absent on plan-based subscriptions and on lines added to the subscription directly.
 * @property-read string|null $subscription_plan_line_item_id ID of the subscription plan line this line was copied from. A variant swap keeps it. Absent on offer-based subscriptions and on lines added to the subscription directly.
 * @property-read \Flint\Model\Money $subtotal_money Base subtotal plus modifier total, before discounts and tax.
 * @property-read 'variant'|'bundle'|'custom'|string $type Whether the line was sold from a catalog variant, a bundle, or a custom item.
 * @property-read \Flint\Model\Money $unit_price_money Price of one unit before modifiers, discounts, and tax. A plan line keeps the price its plan set. A line added or swapped takes the variant's catalog price for the subscription's customer at that time, and keeps it until the line changes again.
 * @property-read string|null $variant_id ID of the catalog variant the line bills. Present on `variant` lines; a variant swap replaces it.
 */
class SubscriptionLineItem extends \Flint\FlintObject
{
    protected const FIELDS = ['allow_quantity_adjustment', 'base_subtotal_money', 'bundle_components', 'bundle_id', 'categories', 'description', 'image', 'max_quantity', 'min_quantity', 'modifier_total_money', 'modifiers', 'name', 'product_id', 'quantity', 'selected_options', 'sku', 'subscription_id', 'subscription_line_item_id', 'subscription_offer_id', 'subscription_plan_line_item_id', 'subtotal_money', 'type', 'unit_price_money', 'variant_id'];
    protected const TYPES = [
        'base_subtotal_money' => \Flint\Model\Money::class,
        'bundle_components' => [\Flint\Model\BundleComponent::class],
        'categories' => [\Flint\Model\CategoryReference::class],
        'image' => \Flint\Model\Image::class,
        'modifier_total_money' => \Flint\Model\Money::class,
        'modifiers' => [\Flint\Model\OrderLineItemModifier::class],
        'selected_options' => [\Flint\Model\SelectedProductOption::class],
        'subtotal_money' => \Flint\Model\Money::class,
        'unit_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
