<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<'refund'|'exchange'|'replacement'|'no_monetary_action'|'store_credit'|string> $allowed_resolution_types Resolution types the policy allows for this line.
 * @property-read \Flint\Model\ReturnLineItemDecisionProposal|null $decision_proposal Terms the policy proposes if the line is approved. Absent when the policy can't propose any.
 * @property-read int $eligible_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read string|null $evaluated_at RFC3339 timestamp.
 * @property-read string|null $expires_at RFC3339 timestamp.
 * @property-read 'final_sale'|'product_excluded'|'category_excluded'|'market_restricted'|'channel_restricted'|'outside_return_window'|'other'|string|null $ineligibility_reason The matched policy's declared exclusion reason. Present exactly when reason is policy_ineligible.
 * @property-read list<\Flint\Model\ReturnPolicyAdjustmentProposal> $policy_adjustment_proposals Fees or credits the policy proposes for this line, to add to a resolution as adjustments.
 * @property-read 'eligible_under_policy'|'manual_review_required'|'return_window_expired'|'quantity_unavailable'|'policy_ineligible'|'resolution_not_allowed'|'reason_not_allowed'|'policy_conflict'|'no_matching_policy'|string $reason Why the line got this result.
 * @property-read string $reason_message Explanation of `reason`.
 * @property-read string|null $return_policy_id ID of the policy that judged the line. Absent when none matched.
 * @property-read string|null $return_policy_revision_id ID of the policy revision that judged the line. Absent when none matched.
 * @property-read 'merchant'|'buyer'|null|string|null $return_shipping_payer Who pays return shipping under the policy. Null when the line is not eligible, requires no merchandise return, or the policy does not specify a payer. This field does not promise a prepaid label.
 * @property-read 'eligible'|'ineligible'|'review_required'|string $status Whether the policy lets the buyer return this. `review_required` means the merchant decides.
 * @property-read list<\Flint\Model\ReturnResolutionUnavailability>|null $unavailable_resolution_types Resolutions the original order's current payments cannot fund, regardless of return policy. Computed on a merchant Return detail or line read. Empty when payments allow every resolution type.
 */
class ReturnLineItemEligibility extends \Flint\FlintObject
{
    protected const FIELDS = ['allowed_resolution_types', 'decision_proposal', 'eligible_quantity', 'evaluated_at', 'expires_at', 'ineligibility_reason', 'policy_adjustment_proposals', 'reason', 'reason_message', 'return_policy_id', 'return_policy_revision_id', 'return_shipping_payer', 'status', 'unavailable_resolution_types'];
    protected const TYPES = [
        'decision_proposal' => \Flint\Model\ReturnLineItemDecisionProposal::class,
        'policy_adjustment_proposals' => [\Flint\Model\ReturnPolicyAdjustmentProposal::class],
        'unavailable_resolution_types' => [\Flint\Model\ReturnResolutionUnavailability::class],
    ] + parent::TYPES;
}
