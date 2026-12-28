<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool|null $allow_quantity_adjustment Whether buyers may adjust this line quantity. Defaults to false. At most one line per plan may allow adjustment.
 * @property-read list<\Flint\Model\BundleComponent>|null $bundle_components Components of the bundle, fixed when the line was added. Omitted on variant and custom lines.
 * @property-read string|null $bundle_id ID of the catalog bundle the line sells. Present on a bundle line.
 * @property-read list<\Flint\Model\CategoryReference>|null $categories Catalog categories of the product or bundle, fixed when the line was added. Omitted on custom lines.
 * @property-read string|null $description Description of the line. A variant line uses the product description and a bundle line uses the bundle description; Flint copied it when the line was added. A custom line uses the description you sent. Omitted when there is none.
 * @property-read \Flint\Model\Image|null $image Primary image of the variant (or its product) or bundle, fixed when the line was added. Omitted on custom lines and when the item has no image.
 * @property-read int|null $max_quantity Maximum buyer quantity. Defaults to 9999. Merchants may set any line quantity from 1 to 9999. Whole-number quantity; fractional quantities are not supported.
 * @property-read int|null $min_quantity Minimum buyer quantity. Defaults to 1. The bounds must enclose the plan line quantity. Whole-number quantity; fractional quantities are not supported.
 * @property-read list<\Flint\Model\OrderLineItemModifier>|null $modifiers Modifiers chosen for the line, with their prices, fixed when the line was added or last changed. Omitted when the line has none.
 * @property-read string|null $name Name of the line. A variant line uses the product name, followed by the variant name when the variant has options, and a bundle line uses the bundle name; Flint copied it when the line was added. A custom line uses the name you sent.
 * @property-read string|null $product_id ID of the product the line's variant belongs to. Present on a variant line; absent on bundle and custom lines, which have no parent product.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read list<\Flint\Model\SelectedProductOption>|null $selected_options Option values that identify the variant, such as size and color, fixed when the line was added. Omitted on bundle and custom lines.
 * @property-read string|null $sku SKU of the variant or bundle, fixed when the line was added. Omitted on custom lines and when the item has no SKU.
 * @property-read string $subscription_plan_line_item_id Unique identifier for this subscription plan line item, prefixed `spli_`.
 * @property-read list<string> $swap_variant_ids IDs of the variants a subscriber can swap this line to, in the order you set. Empty when none are set, and always empty on bundle and custom lines.
 * @property-read list<\Flint\Model\SubscriptionPlanSwapVariant>|null $swap_variants Current sellable alternatives in swap_variant_ids order, excluding the line's own variant and variants priced in a different currency. Present on variant lines, including an empty array.
 * @property-read \Flint\Model\OrderLineItemTax|null $tax How tax applies to the line. A variant line takes its taxable setting and tax category from the variant, and a bundle line from its components; Flint copied them when the line was added. A taxable variant or bundle line with no tax category gets your default line item tax category, or `general`. A custom line has the tax you sent.
 * @property-read 'variant' $type How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line.
 * @property-read \Flint\Model\Money|null $unit_price_money Price of one unit in the plan's currency, before modifiers, discounts, and tax. A variant or bundle line keeps the catalog price from when the line was added.
 * @property-read string $variant_id ID of the catalog variant the line sells. Present on a variant line.
 */
class SubscriptionPlanLineItemVariant extends \Flint\FlintObject
{
    protected const FIELDS = ['allow_quantity_adjustment', 'bundle_components', 'bundle_id', 'categories', 'description', 'image', 'max_quantity', 'min_quantity', 'modifiers', 'name', 'product_id', 'quantity', 'selected_options', 'sku', 'subscription_plan_line_item_id', 'swap_variant_ids', 'swap_variants', 'tax', 'type', 'unit_price_money', 'variant_id'];
    protected const TYPES = [
        'bundle_components' => [\Flint\Model\BundleComponent::class],
        'categories' => [\Flint\Model\CategoryReference::class],
        'image' => \Flint\Model\Image::class,
        'modifiers' => [\Flint\Model\OrderLineItemModifier::class],
        'selected_options' => [\Flint\Model\SelectedProductOption::class],
        'swap_variants' => [\Flint\Model\SubscriptionPlanSwapVariant::class],
        'tax' => \Flint\Model\OrderLineItemTax::class,
        'unit_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
