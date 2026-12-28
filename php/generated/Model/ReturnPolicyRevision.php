<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<'refund'|'exchange'|'replacement'|'no_monetary_action'|'store_credit'|string> $allowed_resolution_types Resolution types a request can use under this policy. A value can't repeat.
 * @property-read 'automatic'|'manual'|string $approval_mode Whether Flint approves eligible lines automatically or waits for merchant review. Automatic approval still waits for the buyer to request a Return.
 * @property-read 'refund'|'store_credit'|'no_monetary_action'|string|null $automatic_resolution_type Outcome Flint creates and confirms itself when `resolution_selection_mode` is `policy_default`. Must be one of `allowed_resolution_types`.
 * @property-read 'manual'|'automatic'|string|null $completion_mode Whether Flint completes a Return judged under this policy when its last completion blocker clears (`automatic`) or waits for you (`manual`).
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $effective_at When this revision started judging requests: when it became current on an active policy, or when its policy was first activated. Absent if it was never current while the policy was active.
 * @property-read 'eligible'|'ineligible'|'review_required'|string $eligibility_result What the policy decides for items it covers.
 * @property-read 'final_sale'|'product_excluded'|'category_excluded'|'market_restricted'|'channel_restricted'|'outside_return_window'|'other'|string|null $ineligibility_reason Why the policy refuses returns. Set only when `eligibility_result` is `ineligible`.
 * @property-read bool|null $is_inspection_required Whether returned merchandise must be inspected. Leave out when no merchandise has to come back.
 * @property-read bool $is_merchandise_return_required Whether the buyer has to send the merchandise back. When `false`, the buyer keeps it and the Return settles the money.
 * @property-read int $priority Which policy wins when several cover an item: the highest priority applies. Zero or higher.
 * @property-read 'automatic'|'manual'|string $receipt_disposition_mode Controls verified merchandise after receipt. automatic creates a disposition at the receiving location with reason inspection_result: sellable without inspection; after an accepted inspection, new and unopened map to sellable, opened, used, incomplete, and undetermined map to quality_control, and damaged and defective map to damaged. Successful tracked dispositions also create an inventory receipt and movement. Untracked merchandise has no inventory effect. If the inventory item is unmapped, the observation is recorded and the generated disposition is failed with failure_code inventory_item_unmapped. Cancel it or create a replacement; retry is unavailable. manual leaves inventory unchanged until an explicit disposition succeeds. When omitted, the value defaults to automatic.
 * @property-read string|null $receiving_location_id ID of the Location buyers send the merchandise to. Required when merchandise has to come back.
 * @property-read 'after_approval'|'after_handoff'|'after_receipt'|'after_inspection'|'manual'|string|null $release_timing Release gate for every resolution type, including exchanges and replacements. Released after the Return is approved. Released after the buyer hands back the required merchandise. Released after the required merchandise is received. Released after the required merchandise passes inspection. Held until a merchant calls POST /v1/return-resolutions/{id}/release.
 * @property-read 'automatic'|'manual'|string|null $resolution_mode Whether Flint creates the buyer's outcome itself (`automatic`) or leaves it to you (`manual`).
 * @property-read 'policy_default'|'buyer_requested'|string|null $resolution_selection_mode Who picks an automatic outcome.
 * @property-read \Flint\Model\ReturnRestockingFeePolicy|null $restocking_fee Fee proposed for each eligible line. Omitted when no fee was supplied. On an ineligible revision, the fee is stored but ignored; its percent must still be from 1 through 100 with at most four decimal places.
 * @property-read string $return_policy_id ID of the policy this revision belongs to.
 * @property-read string $return_policy_revision_id Unique identifier for this return policy revision, prefixed `rpolv_`.
 * @property-read \Flint\Model\ReturnShippingPolicy|null $return_shipping Who pays for shipping the goods back.
 * @property-read \Flint\Model\ReturnWindow|null $return_window How long after its starting event a line can be returned. Leave out for no deadline.
 * @property-read \Flint\Model\ReturnPolicyScopeAll|\Flint\Model\ReturnPolicyScopeInclude $scope Which items the policy covers.
 */
class ReturnPolicyRevision extends \Flint\FlintObject
{
    protected const FIELDS = ['allowed_resolution_types', 'approval_mode', 'automatic_resolution_type', 'completion_mode', 'created_at', 'effective_at', 'eligibility_result', 'ineligibility_reason', 'is_inspection_required', 'is_merchandise_return_required', 'priority', 'receipt_disposition_mode', 'receiving_location_id', 'release_timing', 'resolution_mode', 'resolution_selection_mode', 'restocking_fee', 'return_policy_id', 'return_policy_revision_id', 'return_shipping', 'return_window', 'scope'];
    protected const TYPES = [
        'restocking_fee' => \Flint\Model\ReturnRestockingFeePolicy::class,
        'return_shipping' => \Flint\Model\ReturnShippingPolicy::class,
        'return_window' => \Flint\Model\ReturnWindow::class,
        'scope' => ['match_type' => ['all' => \Flint\Model\ReturnPolicyScopeAll::class, 'include' => \Flint\Model\ReturnPolicyScopeInclude::class]],
    ] + parent::TYPES;
}
