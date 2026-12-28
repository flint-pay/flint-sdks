<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $buyer_refund_amount_money Returned total less policy deductions, floored at zero.
 * @property-read \Flint\Model\Money $buyer_store_credit_amount_money Net store credit for explicitly selected eligible store-credit quantities after policy deductions, floored per line at zero. Separate from returned_total_money, deduction_money, and buyer_refund_amount_money, which cover refund quantities only. Zero when no store credit qualifies.
 * @property-read \Flint\Model\Money $deduction_money Sum of the policy deduction proposals for this selection. Zero when none apply.
 * @property-read \Flint\Model\Money $dispute_covered_money Part of buyer_refund_amount_money already returned to the buyer through a verified lost chargeback or bank return. Applies to the original-payment refund portion of the selection. Zero when verified loss covers none of the refund. Merchant only.
 * @property-read \Flint\Model\Money $refund_shortfall_money Selected refund and store credit value that the original payments cannot fund and dispute_covered_money does not settle. Zero when the selection is fully payable or covered. Dispute coverage applies only to the refund part of the selection. The merchandise entitlement is unchanged. Merchant only.
 * @property-read \Flint\Model\Money $returned_total_money What the buyer paid for these quantities after discounts, including tax. Uses the same allocation as a return resolution.
 * @property-read 'new_gift_card'|string $store_credit_destination Store credit is issued as a new gift card by email. Applies to buyer_store_credit_amount_money.
 * @property-read list<\Flint\Model\RefundTenderEstimateGiftCardRedemption|\Flint\Model\RefundTenderEstimatePaymentIntent> $tender_estimates Estimated original-payment destinations for the payable part of buyer_refund_amount_money, in refund order. Excludes store credit. Empty when no refund is payable.
 */
class ReturnRefundEstimate extends \Flint\FlintObject
{
    protected const FIELDS = ['buyer_refund_amount_money', 'buyer_store_credit_amount_money', 'deduction_money', 'dispute_covered_money', 'refund_shortfall_money', 'returned_total_money', 'store_credit_destination', 'tender_estimates'];
    protected const TYPES = [
        'buyer_refund_amount_money' => \Flint\Model\Money::class,
        'buyer_store_credit_amount_money' => \Flint\Model\Money::class,
        'deduction_money' => \Flint\Model\Money::class,
        'dispute_covered_money' => \Flint\Model\Money::class,
        'refund_shortfall_money' => \Flint\Model\Money::class,
        'returned_total_money' => \Flint\Model\Money::class,
        'tender_estimates' => [['tender_type' => ['gift_card_redemption' => \Flint\Model\RefundTenderEstimateGiftCardRedemption::class, 'payment_intent' => \Flint\Model\RefundTenderEstimatePaymentIntent::class]]],
    ] + parent::TYPES;
}
