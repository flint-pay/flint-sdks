<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<'refund'|'exchange'|'replacement'|'no_monetary_action'|'store_credit'|string> $allowed_resolution_types Resolution types the policy allows for this line.
 * @property-read list<\Flint\Model\BundleComponent> $bundle_components Components of the bundle the line was sold from.
 * @property-read string|null $bundle_id ID of the bundle the line was sold from.
 * @property-read string|null $description Description of the item as sold.
 * @property-read int $eligible_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read string|null $expires_at RFC3339 timestamp.
 * @property-read string $fulfillment_id ID of the fulfillment the units were delivered in.
 * @property-read \Flint\Model\Image|null $image Image of the item as sold.
 * @property-read 'final_sale'|'product_excluded'|'category_excluded'|'market_restricted'|'channel_restricted'|'outside_return_window'|'other'|string|null $ineligibility_reason The matched policy's declared exclusion reason. Present exactly when reason is policy_ineligible.
 * @property-read bool $is_inspection_required Whether the policy requires inspection of the returned units.
 * @property-read bool $is_merchandise_return_required Whether the policy requires the buyer to send the merchandise back.
 * @property-read list<\Flint\Model\BuyerReturnLineItemModifier> $modifiers Modifiers selected on the order line, with their prices.
 * @property-read string $name Name of the item as sold.
 * @property-read string $order_id Order that owns order_line_item_id.
 * @property-read string $order_line_item_id ID of the order line item the units come from.
 * @property-read list<\Flint\Model\ReturnPolicyAdjustmentProposal> $policy_adjustment_proposals Fees or credits the policy proposes for this line, to add to a resolution as adjustments.
 * @property-read string|null $product_id ID of the catalog product the item was sold from.
 * @property-read 'eligible_under_policy'|'manual_review_required'|'return_window_expired'|'quantity_unavailable'|'policy_ineligible'|'resolution_not_allowed'|'reason_not_allowed'|'policy_conflict'|'no_matching_policy'|string $reason Why the line got this result.
 * @property-read string|null $receiving_location_id ID of the Location the policy sends returned merchandise to.
 * @property-read 'after_approval'|'after_handoff'|'after_receipt'|'after_inspection'|'manual'|'unspecified'|string $release_timing Release gate for every resolution type, including exchanges and replacements. Released after the Return is approved. Released after the buyer hands back the required merchandise. Released after the required merchandise is received. Released after the required merchandise passes inspection. Held until a merchant calls POST /v1/return-resolutions/{id}/release. The policy evaluation did not assign a release gate to this line.
 * @property-read int $requested_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read list<\Flint\Model\SelectedProductOption> $selected_options Variant options selected for the item, such as size and color.
 * @property-read string|null $sku SKU of the item as sold.
 * @property-read 'eligible'|'ineligible'|'review_required'|string $status Whether the policy lets the buyer return this. `review_required` means the merchant decides.
 * @property-read list<string> $suggested_return_reason_ids IDs of up to 20 active reasons that apply to this line: category-matched reasons first, then reasons with no categories, each group sorted by handle.
 * @property-read string|null $variant_id ID of the catalog variant the item was sold from.
 */
class BuyerReturnPolicyEvaluationLineItem extends \Flint\FlintObject
{
    protected const FIELDS = ['allowed_resolution_types', 'bundle_components', 'bundle_id', 'description', 'eligible_quantity', 'expires_at', 'fulfillment_id', 'image', 'ineligibility_reason', 'is_inspection_required', 'is_merchandise_return_required', 'modifiers', 'name', 'order_id', 'order_line_item_id', 'policy_adjustment_proposals', 'product_id', 'reason', 'receiving_location_id', 'release_timing', 'requested_quantity', 'selected_options', 'sku', 'status', 'suggested_return_reason_ids', 'variant_id'];
    protected const TYPES = [
        'bundle_components' => [\Flint\Model\BundleComponent::class],
        'image' => \Flint\Model\Image::class,
        'modifiers' => [\Flint\Model\BuyerReturnLineItemModifier::class],
        'policy_adjustment_proposals' => [\Flint\Model\ReturnPolicyAdjustmentProposal::class],
        'selected_options' => [\Flint\Model\SelectedProductOption::class],
    ] + parent::TYPES;
}
