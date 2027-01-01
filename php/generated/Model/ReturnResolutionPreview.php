<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\ReturnResolutionAdjustment> $adjustments Fees and credits to apply to the resolution, at most 50. `no_monetary_action` moves no money, so it ignores them.
 * @property-read int $based_on_return_version Version of the Return the preview was priced against.
 * @property-read \Flint\Model\Money $buyer_payment_amount_money Amount the buyer owes when `deduction_money` and `replacement_total_money` exceed `returned_total_money` plus `credit_adjustment_money`. Zero when the buyer is owed a refund and for `no_monetary_action`.
 * @property-read \Flint\Model\Money $buyer_refund_amount_money Value that goes back to the buyer: `returned_total_money` plus `credit_adjustment_money`, minus `deduction_money` and `replacement_total_money`, when that balance is zero or more. For `store_credit`, the value issued on new gift cards. Zero for `no_monetary_action`.
 * @property-read string $calculated_at RFC3339 timestamp.
 * @property-read string|null $corrects_return_resolution_id ID of the settled resolution to correct. Send only with `resolution_type: correction`.
 * @property-read \Flint\Model\Money $credit_adjustment_money Credits the proposed resolution's adjustments would add to the value returned to the buyer.
 * @property-read \Flint\Model\Money $deduction_money Deductions the proposed resolution's adjustments would take, such as a restocking fee.
 * @property-read \Flint\Model\Money $dispute_covered_money Part of buyer_refund_amount_money already returned to the buyer through a verified lost chargeback or bank return. Applies to original-payment refund resolutions. Zero when verified loss covers none of the refund. Merchant only.
 * @property-read list<\Flint\Model\ReturnResolutionLineItem> $line_items Return lines and quantities to cover, up to 100. Not allowed on a correction.
 * @property-read \Flint\Model\Money $refund_shortfall_money Buyer refund value that the original payments cannot fund and dispute_covered_money does not settle. Zero when fully payable or covered. buyer_refund_amount_money equals the tender_estimates total plus dispute_covered_money plus refund_shortfall_money. Create and confirm can refuse a shortfall with 409 LIMIT_EXCEEDED and maximum_money. They can also return 409 ACTION_NOT_ALLOWED with reason payment_disputed while a dispute holds the funds, or reason refund_unavailable when prior refunds exhaust the original payment balance for an original-payment refund. The refund_unavailable refusal omits maximum_money. Merchant only.
 * @property-read list<\Flint\Model\ReturnReplacementLineItem> $replacement_line_items Merchandise the buyer receives instead, up to 100. Send with `exchange` or `replacement`.
 * @property-read \Flint\Model\Money $replacement_total_money Total of the replacement items the buyer would receive.
 * @property-read 'refund'|'exchange'|'replacement'|'store_credit'|'no_monetary_action'|'correction'|string $resolution_type What the buyer gets for the approved quantity.
 * @property-read string $return_id ID of the Return the resolution is for.
 * @property-read \Flint\Model\Money $returned_total_money Value of the returned units the proposed resolution covers. Zero for `no_monetary_action`.
 * @property-read list<\Flint\Model\RefundTenderEstimateGiftCardRedemption|\Flint\Model\RefundTenderEstimatePaymentIntent> $tender_estimates Estimated amounts by original tender and refund destination. For a replacement return, the order that collected a payment share is the payment intent's order_id. For a gift card share, read each refund's order_id after the resolution runs. Empty when no amount is payable.
 */
class ReturnResolutionPreview extends \Flint\FlintObject
{
    protected const FIELDS = ['adjustments', 'based_on_return_version', 'buyer_payment_amount_money', 'buyer_refund_amount_money', 'calculated_at', 'corrects_return_resolution_id', 'credit_adjustment_money', 'deduction_money', 'dispute_covered_money', 'line_items', 'refund_shortfall_money', 'replacement_line_items', 'replacement_total_money', 'resolution_type', 'return_id', 'returned_total_money', 'tender_estimates'];
    protected const TYPES = [
        'adjustments' => [\Flint\Model\ReturnResolutionAdjustment::class],
        'buyer_payment_amount_money' => \Flint\Model\Money::class,
        'buyer_refund_amount_money' => \Flint\Model\Money::class,
        'credit_adjustment_money' => \Flint\Model\Money::class,
        'deduction_money' => \Flint\Model\Money::class,
        'dispute_covered_money' => \Flint\Model\Money::class,
        'line_items' => [\Flint\Model\ReturnResolutionLineItem::class],
        'refund_shortfall_money' => \Flint\Model\Money::class,
        'replacement_line_items' => [\Flint\Model\ReturnReplacementLineItem::class],
        'replacement_total_money' => \Flint\Model\Money::class,
        'returned_total_money' => \Flint\Model\Money::class,
        'tender_estimates' => [['tender_type' => ['gift_card_redemption' => \Flint\Model\RefundTenderEstimateGiftCardRedemption::class, 'payment_intent' => \Flint\Model\RefundTenderEstimatePaymentIntent::class]]],
    ] + parent::TYPES;
}
