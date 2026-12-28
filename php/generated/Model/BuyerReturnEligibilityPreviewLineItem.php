<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\BundleComponent> $bundle_components Components of the bundle the line was sold from.
 * @property-read string|null $bundle_id ID of the bundle the line was sold from.
 * @property-read bool $can_buyer_request Whether the buyer can request this line themselves, through a customer session, right now. False when no policy covers the item, when it is not eligible, or when the store offers no reason for it. Read eligibility.reason and ineligibility_reason to say why.
 * @property-read string|null $description Description of the item as sold.
 * @property-read \Flint\Model\BuyerReturnLineItemEligibility $eligibility How the policy judged this line.
 * @property-read list<\Flint\Model\ReturnExchangeVariant> $exchange_variants Available alternatives for an exchange of this product. Empty when alternatives were omitted from the request or none are available.
 * @property-read string $fulfillment_id ID of the fulfillment the units were delivered in.
 * @property-read \Flint\Model\Image|null $image Image of the item as sold.
 * @property-read list<\Flint\Model\BuyerReturnLineItemModifier> $modifiers Modifiers selected on the order line, with their prices.
 * @property-read string $name Name of the item as sold.
 * @property-read string $order_id Order that owns order_line_item_id.
 * @property-read string $order_line_item_id ID of the order line item the units come from.
 * @property-read string|null $product_id ID of the catalog product the item was sold from.
 * @property-read int|null $requested_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read list<\Flint\Model\SelectedProductOption> $selected_options Variant options selected for the item, such as size and color.
 * @property-read string|null $sku SKU of the item as sold.
 * @property-read list<\Flint\Model\ReturnReasonSummary> $suggested_return_reasons Active reasons that apply to this item, up to 20. Category-scoped reasons come first, then reasons that apply to every item. Each group sorts by handle ascending, with return_reason_id ascending as the tiebreak.
 * @property-read string|null $variant_id ID of the catalog variant the item was sold from.
 */
class BuyerReturnEligibilityPreviewLineItem extends \Flint\FlintObject
{
    protected const FIELDS = ['bundle_components', 'bundle_id', 'can_buyer_request', 'description', 'eligibility', 'exchange_variants', 'fulfillment_id', 'image', 'modifiers', 'name', 'order_id', 'order_line_item_id', 'product_id', 'requested_quantity', 'selected_options', 'sku', 'suggested_return_reasons', 'variant_id'];
    protected const TYPES = [
        'bundle_components' => [\Flint\Model\BundleComponent::class],
        'eligibility' => \Flint\Model\BuyerReturnLineItemEligibility::class,
        'exchange_variants' => [\Flint\Model\ReturnExchangeVariant::class],
        'image' => \Flint\Model\Image::class,
        'modifiers' => [\Flint\Model\BuyerReturnLineItemModifier::class],
        'selected_options' => [\Flint\Model\SelectedProductOption::class],
        'suggested_return_reasons' => [\Flint\Model\ReturnReasonSummary::class],
    ] + parent::TYPES;
}
