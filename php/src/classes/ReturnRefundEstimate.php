<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read MoneyValue $buyer_refund_amount_money
 * @property-read MoneyValue $buyer_store_credit_amount_money
 * @property-read MoneyValue $deduction_money
 * @property-read ?MoneyValue $dispute_covered_money
 * @property-read MoneyValue $refund_shortfall_money
 * @property-read MoneyValue $returned_total_money
 * @property-read string $store_credit_destination
 * @property-read list<ReturnRefundEstimateTenderEstimatesItemPaymentIntent|ReturnRefundEstimateTenderEstimatesItemGiftCardRedemption|\stdClass> $tender_estimates
 * Presence-aware response; omitted optional fields return null. */
final class ReturnRefundEstimate extends Model {
    /** @param array{'buyer_refund_amount_money': mixed, 'buyer_store_credit_amount_money': mixed, 'deduction_money': mixed, 'dispute_covered_money'?: mixed, 'refund_shortfall_money': mixed, 'returned_total_money': mixed, 'store_credit_destination': string, 'tender_estimates': list<mixed>, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ReturnRefundEstimate')); }
    /** Returned total less policy deductions, floored at zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getBuyerRefundAmountMoney(): MoneyValue { return $this->get('buyer_refund_amount_money'); }
    public function hasBuyerRefundAmountMoney(): bool { return $this->has('buyer_refund_amount_money'); }
    /** Net store credit for explicitly selected eligible store-credit quantities after policy deductions, floored per line at zero. Separate from returned_total_money, deduction_money, and buyer_refund_amount_money, which cover refund quantities only. Zero when no store credit qualifies. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getBuyerStoreCreditAmountMoney(): MoneyValue { return $this->get('buyer_store_credit_amount_money'); }
    public function hasBuyerStoreCreditAmountMoney(): bool { return $this->has('buyer_store_credit_amount_money'); }
    /** Sum of the policy deduction proposals for this selection. Zero when none apply. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getDeductionMoney(): MoneyValue { return $this->get('deduction_money'); }
    public function hasDeductionMoney(): bool { return $this->has('deduction_money'); }
    /** Part of buyer_refund_amount_money already returned to the buyer through a verified lost chargeback or bank return. Applies to the original-payment refund portion of the selection. Zero when verified loss covers none of the refund. Merchant only. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getDisputeCoveredMoney(): ?MoneyValue { return $this->get('dispute_covered_money'); }
    public function hasDisputeCoveredMoney(): bool { return $this->has('dispute_covered_money'); }
    /** Selected refund and store credit value that the original payments cannot fund and dispute_covered_money does not settle. Zero when the selection is fully payable or covered. Dispute coverage applies only to the refund part of the selection. The merchandise entitlement is unchanged. Merchant only. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getRefundShortfallMoney(): MoneyValue { return $this->get('refund_shortfall_money'); }
    public function hasRefundShortfallMoney(): bool { return $this->has('refund_shortfall_money'); }
    /** What the buyer paid for these quantities after discounts, including tax. Uses the same allocation as a return resolution. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getReturnedTotalMoney(): MoneyValue { return $this->get('returned_total_money'); }
    public function hasReturnedTotalMoney(): bool { return $this->has('returned_total_money'); }
    /** Store credit is issued as a new gift card by email. Applies to buyer_store_credit_amount_money. Value enum: "new_gift_card".
     * @return string
     */
    public function getStoreCreditDestination(): string { return $this->get('store_credit_destination'); }
    public function hasStoreCreditDestination(): bool { return $this->has('store_credit_destination'); }
    /** Estimated original-payment destinations for the payable part of buyer_refund_amount_money, in refund order. Excludes store credit. Empty when no refund is payable. [] (Value): {@see ReturnRefundTenderEstimate}. One original tender and its estimated share of a return refund.
     * @return list<ReturnRefundEstimateTenderEstimatesItemPaymentIntent|ReturnRefundEstimateTenderEstimatesItemGiftCardRedemption|\stdClass>
     */
    public function getTenderEstimates(): array { return $this->get('tender_estimates'); }
    public function hasTenderEstimates(): bool { return $this->has('tender_estimates'); }
}
