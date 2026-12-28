<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\PromotionAmountOffMethod|\Flint\Model\PromotionBuyXGetYMethod|\Flint\Model\PromotionPercentOffMethod $application_method Discount effect and how it applies to eligible items or charges.
 * @property-read bool $available Whether the promotion can apply right now: it is active, inside its schedule, under its max_uses, and, when code-gated, has at least one redeemable code.
 * @property-read list<\Flint\Model\PromotionCode>|null $codes The codes this request created, in request order. Present only on the `POST /v1/promotions` response, where it is `[]` for a promotion created without codes. Read codes later with `GET /v1/promotion-codes?promotion_id=`.
 * @property-read \Flint\Model\PromotionCodesSummary|null $codes_summary Read-only rollup of this promotion's codes. Present only on code-gated promotions; automatic promotions omit it.
 * @property-read \Flint\Model\PromotionCombinesWith $combines_with Which promotion discount classes this promotion may share an order with. Both promotions must allow each other's class. Manual discounts are ignored. See Promotion for the evaluation order.
 * @property-read string|null $created_at When the promotion was created, as an RFC3339 timestamp.
 * @property-read string|null $description Optional description of the promotion for your own records.
 * @property-read 'order'|'line_item'|'service_charge'|string $discount_class Whether the promotion discounts the order, individual line items, or service charges.
 * @property-read string $display_name Buyer-facing promotion name shown in checkout and order discount surfaces.
 * @property-read \Flint\FlintObject|null $eligibility_rules Conditions an order must satisfy for the promotion to apply. Omitted when the promotion has no eligibility conditions.
 * @property-read \Flint\Model\PromotionExclusivity|null $exclusivity Optional group and priority used to choose one promotion from competing promotions in the same group. See Promotion for the evaluation order.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read int|null $max_uses Maximum number of redemptions across all codes and automatic applications. Omitted when there is no redemption limit.
 * @property-read int|null $max_uses_per_customer Maximum reserved and redeemed uses per identified customer across every code and automatic or ID-based application. Checked atomically when payment starts. Failed, canceled, or expired attempts release their reservation; refunds do not restore uses. Counts only within the same merchant and environment; live and test mode are separate. Without an identified customer, returns 409 PROMOTION_DECLINED with reason customer_required. Null when there is no per-customer limit.
 * @property-read string|null $merchant_id Identifier of the merchant that owns the promotion.
 * @property-read array<string, string>|null $metadata Key-value data you attach to the promotion.
 * @property-read string $name Internal promotion name for dashboards, searching, and reporting.
 * @property-read string $promotion_id Unique identifier for the promotion.
 * @property-read 'automatic'|'code'|string $redemption_type Whether the promotion applies automatically when its rules match or requires a promotion code.
 * @property-read \Flint\Model\PromotionSchedule|null $schedule Optional start and end times that limit when the promotion can apply.
 * @property-read 'active'|'inactive'|'archived'|string $status Lifecycle status. Set active or inactive with PATCH; DELETE sets archived. An active promotion can still be unavailable: read available.
 * @property-read 'inactive'|'archived'|'not_yet_started'|'expired'|'exhausted'|'no_active_codes'|string|null $unavailable_reason Why available is false. Present only when available is false.
 * @property-read string|null $updated_at When the promotion was last updated, as an RFC3339 timestamp.
 * @property-read int $uses_count Number of times the promotion has been redeemed.
 * @property-read int $version Persisted owned-state version. Clock-based availability and expanded resources do not advance this counter.
 */
class Promotion extends \Flint\FlintObject
{
    protected const FIELDS = ['application_method', 'available', 'codes', 'codes_summary', 'combines_with', 'created_at', 'description', 'discount_class', 'display_name', 'eligibility_rules', 'exclusivity', 'external_reference_id', 'max_uses', 'max_uses_per_customer', 'merchant_id', 'metadata', 'name', 'promotion_id', 'redemption_type', 'schedule', 'status', 'unavailable_reason', 'updated_at', 'uses_count', 'version'];
    protected const TYPES = [
        'application_method' => ['type' => ['amount_off' => \Flint\Model\PromotionAmountOffMethod::class, 'buy_x_get_y' => \Flint\Model\PromotionBuyXGetYMethod::class, 'percent_off' => \Flint\Model\PromotionPercentOffMethod::class]],
        'codes' => [\Flint\Model\PromotionCode::class],
        'codes_summary' => \Flint\Model\PromotionCodesSummary::class,
        'combines_with' => \Flint\Model\PromotionCombinesWith::class,
        'exclusivity' => \Flint\Model\PromotionExclusivity::class,
        'metadata' => ['*' => null],
        'schedule' => \Flint\Model\PromotionSchedule::class,
    ] + parent::TYPES;
}
