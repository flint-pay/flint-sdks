<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money|null $amount_money Calculated discount amount for this promotion candidate before final application, when available.
 * @property-read \Flint\Model\Money|null $applied_money Discount amount applied to the order for candidates in applied[].
 * @property-read \Flint\Model\PromotionCombinesWith|null $combines_with Which promotion discount classes this promotion may share an order with. Both promotions must allow each other's class.
 * @property-read \Flint\Model\Money|null $current_money Current money amount counted toward threshold_money for available[] candidates.
 * @property-read string $customer_facing_name The name buyers see for the promotion: its `display_name`, or its `name` when it has no display name.
 * @property-read 'order'|'line_item'|'service_charge'|string|null $discount_class Whether the promotion discounts the order, individual line items, or service charges.
 * @property-read \Flint\Model\PromotionExclusivity|null $exclusivity The promotion's exclusivity group and priority. Promotions in the same group compete, and only one of them applies.
 * @property-read \Flint\Model\Money|null $gap_money Additional money amount needed to reach threshold_money for available[] candidates.
 * @property-read list<string>|null $order_charge_ids IDs of the order charges the discount applies to. Set for `service_charge` promotions.
 * @property-read list<string>|null $order_line_item_ids IDs of the order line items the discount applies to. Omitted when it applies to none.
 * @property-read string|null $promotion_code The code the buyer entered. Omitted when the promotion applies automatically.
 * @property-read string|null $promotion_code_id ID of the promotion code the buyer entered. Omitted when the promotion applies automatically.
 * @property-read 'already_applied'|'automatic_disabled'|'buy_item_missing'|'code_invalid'|'code_required'|'codes_disabled'|'currency_mismatch'|'customer_limit_reached'|'customer_mismatch'|'customer_required'|'exhausted'|'expired'|'inactive'|'max_promotions_reached'|'minimum_not_met'|'no_discountable_balance'|'not_combinable'|'not_eligible'|'not_yet_started'|'recurrence_completed'|'superseded'|'superseded_by_better_offer'|'superseded_by_higher_priority'|'unknown_type'|string|null $promotion_decline_reason Why the promotion did not apply, or stopped applying. Omitted for a promotion that applies.
 * @property-read string $promotion_id ID of the promotion.
 * @property-read \Flint\Model\Money|null $threshold_money Minimum money amount required by a threshold rule for available[] candidates.
 * @property-read \Flint\Model\Money|null $would_have_applied_money Discount amount this candidate would have applied if it had been eligible and won conflict resolution.
 */
class PromotionCandidate extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'applied_money', 'combines_with', 'current_money', 'customer_facing_name', 'discount_class', 'exclusivity', 'gap_money', 'order_charge_ids', 'order_line_item_ids', 'promotion_code', 'promotion_code_id', 'promotion_decline_reason', 'promotion_id', 'threshold_money', 'would_have_applied_money'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'applied_money' => \Flint\Model\Money::class,
        'combines_with' => \Flint\Model\PromotionCombinesWith::class,
        'current_money' => \Flint\Model\Money::class,
        'exclusivity' => \Flint\Model\PromotionExclusivity::class,
        'gap_money' => \Flint\Model\Money::class,
        'threshold_money' => \Flint\Model\Money::class,
        'would_have_applied_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
