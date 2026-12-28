<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $evaluated_at RFC3339 timestamp.
 * @property-read list<\Flint\Model\ReturnEligibilityPreviewLineItem> $line_items Eligibility of each line asked about.
 * @property-read string $order_id ID of the Order the units come from.
 * @property-read \Flint\Model\ReturnPolicyEvaluation $policy_evaluation How the active return policies judged the lines.
 * @property-read \Flint\Model\ReturnRefundEstimate|null $refund_estimate Estimate for selected eligible quantities requested as refund, or with no requested resolution when refund is allowed. Also includes explicitly requested eligible store credit. Null when no selected line qualifies for refund or store credit. The store's inspection and its final decision can change the refund. Nothing is reserved.
 * @property-read \Flint\Model\ReturnEligibilitySelectionAllRemainingFulfilled|\Flint\Model\ReturnEligibilitySelectionLineItems $selection The selection the preview was run for.
 * @property-read 'eligible'|'ineligible'|'review_required'|string $status Overall result for the selection. `review_required` when the lines differ.
 * @property-read list<\Flint\Model\ReturnResolutionUnavailability>|null $unavailable_resolution_types Resolutions the order's current payments cannot fund, regardless of return policy. Empty when payments allow every resolution type. A type excluded only by policy may still be available through a merchant_discretion override.
 */
class ReturnEligibilityPreview extends \Flint\FlintObject
{
    protected const FIELDS = ['evaluated_at', 'line_items', 'order_id', 'policy_evaluation', 'refund_estimate', 'selection', 'status', 'unavailable_resolution_types'];
    protected const TYPES = [
        'line_items' => [\Flint\Model\ReturnEligibilityPreviewLineItem::class],
        'policy_evaluation' => \Flint\Model\ReturnPolicyEvaluation::class,
        'refund_estimate' => \Flint\Model\ReturnRefundEstimate::class,
        'selection' => ['selection_type' => ['all_remaining_fulfilled' => \Flint\Model\ReturnEligibilitySelectionAllRemainingFulfilled::class, 'line_items' => \Flint\Model\ReturnEligibilitySelectionLineItems::class]],
        'unavailable_resolution_types' => [\Flint\Model\ReturnResolutionUnavailability::class],
    ] + parent::TYPES;
}
