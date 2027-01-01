<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'buyer_payment'|'manual_release'|string|null $action_reason Why a requires_action resolution is waiting. buyer_payment means the buyer must pay the exchange balance; manual_release means the merchant must release the resolution.
 * @property-read 'buyer'|'merchant'|string|null $action_required_by Who has to act while the resolution's status is `requires_action`.
 * @property-read list<\Flint\Model\BuyerReturnResolutionAdjustment> $adjustments Fees and credits applied to the resolution's amounts.
 * @property-read \Flint\Model\Money $buyer_payment_amount_money Amount the buyer owes when deduction_money and replacement_total_money exceed returned_total_money plus credit_adjustment_money. Zero when the buyer is owed a refund and for no_monetary_action.
 * @property-read \Flint\Model\Money $buyer_refund_amount_money Value returned to the buyer: returned_total_money plus credit_adjustment_money, minus deduction_money and replacement_total_money, when that balance is zero or more. For store_credit, the value issued on new gift cards. Zero for no_monetary_action.
 * @property-read string|null $canceled_at RFC3339 timestamp.
 * @property-read 'buyer_request'|'merchant_request'|'duplicate'|'expired'|'created_in_error'|'other'|string|null $cancellation_reason Why the resolution was canceled.
 * @property-read string|null $confirmed_at RFC3339 timestamp.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read \Flint\Model\Money $credit_adjustment_money Credits added by the resolution's adjustments.
 * @property-read \Flint\Model\Money $deduction_money Deductions taken by the resolution's adjustments, such as a restocking fee.
 * @property-read list<\Flint\Model\BuyerReturnResolutionExecutionBlocker> $execution_blockers What a confirmed resolution is still waiting for. Empty when nothing is.
 * @property-read 'refund_payment_balance_unavailable'|'refund_payment_disputed'|'gift_card_refund_destination_required'|'store_credit_unavailable'|'refund_creation_failed'|'refund_failed'|'refund_line_value_unavailable'|'payment_intent_creation_failed'|'payment_failed'|'exchange_funding_changed'|'replacement_order_creation_failed'|'replacement_fulfillment_canceled'|'resolution_effect_failed'|string|null $failure_code Reason code for a failed Return resolution, when available. refund_payment_balance_unavailable means the original payments cannot fund the resolution; check for disputes and previous refunds before adjusting the resolution. refund_payment_disputed means a dispute blocked the refund. Retry after the dispute closes in your favor. refund_line_value_unavailable means another refund already returned part of an order line, so retrying cannot succeed; cancel the resolution and resolve the line for fewer units or without a refund. replacement_fulfillment_canceled means the replacement Order's fulfillment was canceled, so it won't be sent. gift_card_refund_destination_required means the original gift card cannot accept the refund; retry with gift_card_refund_destination set to new_gift_card. store_credit_unavailable means the original payment cannot fund store credit; cancel the resolution and create a refund resolution.
 * @property-read string|null $failure_message Explanation of a failed Return resolution, when available.
 * @property-read string|null $fulfilled_at When the resolution completed.
 * @property-read 'original'|'new_gift_card'|string|null $gift_card_refund_destination Where the gift-card-paid portion is refunded. original credits the original gift card; new_gift_card issues new gift cards. Accepted for refund, exchange, and correction, except a correction of store_credit. Omit for store_credit, replacement, and no_monetary_action; sending it returns INVALID_REQUEST with a NOT_ALLOWED detail at gift_card_refund_destination and conflicting_fields naming resolution_type. Store credit and its corrections always issue new gift cards. PATCH can change it only while proposed. Retry persists the chosen destination before starting the new attempt.
 * @property-read list<\Flint\Model\ReturnResolutionLineItem> $line_items Return lines and quantities the resolution covers. Absent on a correction.
 * @property-read array<string, mixed> $metadata Always empty for buyer credentials.
 * @property-read 'original_price'|'current_price'|'merchant_agreed_price'|string|null $pricing_basis How replacement lines are priced. Present on exchanges and replacements.
 * @property-read list<\Flint\Model\ReturnReplacementLineItem> $replacement_line_items Merchandise the buyer receives instead, for an exchange or replacement.
 * @property-read \Flint\Model\Money $replacement_total_money Total of the replacement items the buyer receives.
 * @property-read 'refund'|'exchange'|'replacement'|'store_credit'|'no_monetary_action'|'correction'|string $resolution_type What the buyer gets for the approved quantity.
 * @property-read string $return_id ID of the Return the resolution belongs to.
 * @property-read string $return_resolution_id Unique identifier for this return resolution, prefixed `retres_`.
 * @property-read \Flint\Model\Money $returned_total_money Value of the returned units this resolution covers. Zero for no_monetary_action.
 * @property-read 'proposed'|'pending'|'requires_action'|'completed'|'failed'|'canceled'|string $status completed means the buyer has the value: every linked Refund succeeded, any balance was collected, and any replacement Order's fulfillment_status is fulfilled or not_applicable.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class BuyerReturnResolution extends \Flint\FlintObject
{
    protected const FIELDS = ['action_reason', 'action_required_by', 'adjustments', 'buyer_payment_amount_money', 'buyer_refund_amount_money', 'canceled_at', 'cancellation_reason', 'confirmed_at', 'created_at', 'credit_adjustment_money', 'deduction_money', 'execution_blockers', 'failure_code', 'failure_message', 'fulfilled_at', 'gift_card_refund_destination', 'line_items', 'metadata', 'pricing_basis', 'replacement_line_items', 'replacement_total_money', 'resolution_type', 'return_id', 'return_resolution_id', 'returned_total_money', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'adjustments' => [\Flint\Model\BuyerReturnResolutionAdjustment::class],
        'buyer_payment_amount_money' => \Flint\Model\Money::class,
        'buyer_refund_amount_money' => \Flint\Model\Money::class,
        'credit_adjustment_money' => \Flint\Model\Money::class,
        'deduction_money' => \Flint\Model\Money::class,
        'execution_blockers' => [\Flint\Model\BuyerReturnResolutionExecutionBlocker::class],
        'line_items' => [\Flint\Model\ReturnResolutionLineItem::class],
        'metadata' => ['*' => null],
        'replacement_line_items' => [\Flint\Model\ReturnReplacementLineItem::class],
        'replacement_total_money' => \Flint\Model\Money::class,
        'returned_total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
