<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $evaluated_at RFC3339 timestamp.
 * @property-read string|null $expires_at RFC3339 timestamp.
 * @property-read list<\Flint\Model\BuyerReturnPolicyEvaluationLineItem> $line_items Eligibility of each line asked about.
 * @property-read 'eligible_under_policy'|'manual_review_required'|'return_window_expired'|'quantity_unavailable'|'policy_ineligible'|'resolution_not_allowed'|'reason_not_allowed'|'policy_conflict'|'no_matching_policy'|string $reason Why the selection got this result.
 * @property-read string $reason_message Explanation of `reason`.
 * @property-read string|null $return_policy_id ID of the policy that judged the lines. Absent when none matched.
 * @property-read string|null $return_policy_revision_id ID of the policy revision that judged the lines. Absent when none matched.
 * @property-read 'eligible'|'ineligible'|'review_required'|string $status Overall result for the selection. `review_required` when the lines differ.
 */
class BuyerReturnPolicyEvaluation extends \Flint\FlintObject
{
    protected const FIELDS = ['evaluated_at', 'expires_at', 'line_items', 'reason', 'reason_message', 'return_policy_id', 'return_policy_revision_id', 'status'];
    protected const TYPES = [
        'line_items' => [\Flint\Model\BuyerReturnPolicyEvaluationLineItem::class],
    ] + parent::TYPES;
}
