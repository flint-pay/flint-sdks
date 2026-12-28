<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'return_shipping_fee'|'restocking_fee'|'other_fee'|'goodwill_credit'|'price_correction'|'other'|string $adjustment_type What the fee or credit is for.
 * @property-read \Flint\Model\Money $applied_amount_money Amount that counts toward the resolution. It can't exceed `assessed_amount_money`, and is zero when the adjustment is waived.
 * @property-read \Flint\Model\Money $assessed_amount_money Amount the fee or credit comes to before any waiver. Same currency as `applied_amount_money`.
 * @property-read 'return_policy'|'inspection_result'|'return_shipping_cost'|'customer_service'|'manual_correction'|'other'|string $reason Why the adjustment was made.
 * @property-read string|null $reason_message Optional detail about `reason`, kept with the record.
 * @property-read string|null $return_id Return that owns return_line_item_id. `null` when return_line_item_id is null.
 * @property-read string|null $return_line_item_id ID of the Return line a deduction applies to. Absent when it applies to the resolution as a whole.
 * @property-read string|null $return_policy_id Policy that owns return_policy_revision_id. `null` when return_policy_revision_id is null.
 * @property-read string|null $return_policy_revision_id ID of the return policy revision that judged the Return line, recorded when `reason` is `return_policy`. Absent for other reasons.
 * @property-read string $return_resolution_adjustment_id Unique identifier for this return resolution adjustment, prefixed `retadj_`.
 * @property-read 'applied'|'waived'|string $status Whether the adjustment counts toward the buyer's value. A waived adjustment applies zero.
 * @property-read 'deduction'|'credit'|string $value_effect Whether the adjustment reduces or increases what the buyer receives.
 * @property-read string|null $waived_at RFC3339 timestamp.
 * @property-read \Flint\Model\ReturnActor|null $waived_by Who waived the adjustment.
 * @property-read 'policy_override'|'merchant_review'|'customer_service'|'other'|string|null $waiver_reason Why the adjustment was waived.
 * @property-read string|null $waiver_reason_message Detail about `waiver_reason`.
 */
class ReturnResolutionAdjustment extends \Flint\FlintObject
{
    protected const FIELDS = ['adjustment_type', 'applied_amount_money', 'assessed_amount_money', 'reason', 'reason_message', 'return_id', 'return_line_item_id', 'return_policy_id', 'return_policy_revision_id', 'return_resolution_adjustment_id', 'status', 'value_effect', 'waived_at', 'waived_by', 'waiver_reason', 'waiver_reason_message'];
    protected const TYPES = [
        'applied_amount_money' => \Flint\Model\Money::class,
        'assessed_amount_money' => \Flint\Model\Money::class,
        'waived_by' => \Flint\Model\ReturnActor::class,
    ] + parent::TYPES;
}
