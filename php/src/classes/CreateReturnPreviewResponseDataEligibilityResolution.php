<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<CreateReturnPreviewResponseDataEligibilityResolutionAdjustmentsItem> $adjustments
 * @property-read int $based_on_return_version
 * @property-read CreateReturnPreviewResponseDataEligibilityResolutionBuyerPaymentAmountMoney $buyer_payment_amount_money
 * @property-read CreateReturnPreviewResponseDataEligibilityResolutionBuyerRefundAmountMoney $buyer_refund_amount_money
 * @property-read string $calculated_at
 * @property-read ?string $corrects_return_resolution_id
 * @property-read CreateReturnPreviewResponseDataEligibilityResolutionCreditAdjustmentMoney $credit_adjustment_money
 * @property-read CreateReturnPreviewResponseDataEligibilityResolutionDeductionMoney $deduction_money
 * @property-read CreateReturnPreviewResponseDataEligibilityResolutionDisputeCoveredMoney $dispute_covered_money
 * @property-read list<CreateReturnPreviewResponseDataEligibilityResolutionLineItemsItem> $line_items
 * @property-read CreateReturnPreviewResponseDataEligibilityResolutionRefundShortfallMoney $refund_shortfall_money
 * @property-read list<CreateReturnPreviewResponseDataEligibilityResolutionReplacementLineItemsItem> $replacement_line_items
 * @property-read CreateReturnPreviewResponseDataEligibilityResolutionReplacementTotalMoney $replacement_total_money
 * @property-read string $resolution_type
 * @property-read string $return_id
 * @property-read CreateReturnPreviewResponseDataEligibilityResolutionReturnedTotalMoney $returned_total_money
 * @property-read list<CreateReturnPreviewResponseDataEligibilityResolutionTenderEstimatesItemPaymentIntent|CreateReturnPreviewResponseDataEligibilityResolutionTenderEstimatesItemGiftCardRedemption|\stdClass> $tender_estimates
 * Presence-aware response; omitted optional fields return null. */
final class CreateReturnPreviewResponseDataEligibilityResolution extends Model {
    /** @param array{'adjustments': list<mixed>, 'based_on_return_version': int, 'buyer_payment_amount_money': mixed, 'buyer_refund_amount_money': mixed, 'calculated_at': string, 'corrects_return_resolution_id'?: string, 'credit_adjustment_money': mixed, 'deduction_money': mixed, 'dispute_covered_money': mixed, 'line_items': list<mixed>, 'refund_shortfall_money': mixed, 'replacement_line_items': list<mixed>, 'replacement_total_money': mixed, 'resolution_type': string, 'return_id': string, 'returned_total_money': mixed, 'tender_estimates': list<mixed>, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CreateReturnPreviewResponseDataEligibilityResolution')); }
    /** Fees and credits to apply to the resolution, at most 50. [] (Value): {@see CreateReturnPreviewResponseDataEligibilityResolutionAdjustmentsItem}. A fee or credit applied to a return resolution, such as a restocking fee, with the assessed and applied amounts and any waiver.
     * @return list<CreateReturnPreviewResponseDataEligibilityResolutionAdjustmentsItem>
     */
    public function getAdjustments(): array { return $this->get('adjustments'); }
    public function hasAdjustments(): bool { return $this->has('adjustments'); }
    /** Version of the Return the preview was priced against. Format: int64. minimum: 0.
     * @return int
     */
    public function getBasedOnReturnVersion(): int { return $this->get('based_on_return_version'); }
    public function hasBasedOnReturnVersion(): bool { return $this->has('based_on_return_version'); }
    /** Amount the buyer owes when `deduction_money` and `replacement_total_money` exceed `returned_total_money` plus `credit_adjustment_money`. Zero when the buyer is owed a refund and for `no_monetary_action`. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return CreateReturnPreviewResponseDataEligibilityResolutionBuyerPaymentAmountMoney
     */
    public function getBuyerPaymentAmountMoney(): CreateReturnPreviewResponseDataEligibilityResolutionBuyerPaymentAmountMoney { return $this->get('buyer_payment_amount_money'); }
    public function hasBuyerPaymentAmountMoney(): bool { return $this->has('buyer_payment_amount_money'); }
    /** Value that goes back to the buyer: `returned_total_money` plus `credit_adjustment_money`, minus `deduction_money` and `replacement_total_money`, when that balance is zero or more. For `store_credit`, the value issued on new gift cards. Zero for `no_monetary_action`. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return CreateReturnPreviewResponseDataEligibilityResolutionBuyerRefundAmountMoney
     */
    public function getBuyerRefundAmountMoney(): CreateReturnPreviewResponseDataEligibilityResolutionBuyerRefundAmountMoney { return $this->get('buyer_refund_amount_money'); }
    public function hasBuyerRefundAmountMoney(): bool { return $this->has('buyer_refund_amount_money'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return string
     */
    public function getCalculatedAt(): string { return $this->get('calculated_at'); }
    public function hasCalculatedAt(): bool { return $this->has('calculated_at'); }
    /** ID of the settled resolution to correct. Send only with `resolution_type: correction`.
     * @return ?string
     */
    public function getCorrectsReturnResolutionId(): ?string { return $this->get('corrects_return_resolution_id'); }
    public function hasCorrectsReturnResolutionId(): bool { return $this->has('corrects_return_resolution_id'); }
    /** Credits the proposed resolution's adjustments would add to the value returned to the buyer. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return CreateReturnPreviewResponseDataEligibilityResolutionCreditAdjustmentMoney
     */
    public function getCreditAdjustmentMoney(): CreateReturnPreviewResponseDataEligibilityResolutionCreditAdjustmentMoney { return $this->get('credit_adjustment_money'); }
    public function hasCreditAdjustmentMoney(): bool { return $this->has('credit_adjustment_money'); }
    /** Deductions the proposed resolution's adjustments would take, such as a restocking fee. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return CreateReturnPreviewResponseDataEligibilityResolutionDeductionMoney
     */
    public function getDeductionMoney(): CreateReturnPreviewResponseDataEligibilityResolutionDeductionMoney { return $this->get('deduction_money'); }
    public function hasDeductionMoney(): bool { return $this->has('deduction_money'); }
    /** Part of buyer_refund_amount_money already returned to the buyer through a verified lost chargeback or bank return. Applies to original-payment refund resolutions. Zero when verified loss covers none of the refund. Merchant only. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return CreateReturnPreviewResponseDataEligibilityResolutionDisputeCoveredMoney
     */
    public function getDisputeCoveredMoney(): CreateReturnPreviewResponseDataEligibilityResolutionDisputeCoveredMoney { return $this->get('dispute_covered_money'); }
    public function hasDisputeCoveredMoney(): bool { return $this->has('dispute_covered_money'); }
    /** Return lines and quantities to cover, up to 100. Not allowed on a correction. [] (Value): {@see CreateReturnPreviewResponseDataEligibilityResolutionLineItemsItem}. A return line included in a resolution, with its quantity and returned total.
     * @return list<CreateReturnPreviewResponseDataEligibilityResolutionLineItemsItem>
     */
    public function getLineItems(): array { return $this->get('line_items'); }
    public function hasLineItems(): bool { return $this->has('line_items'); }
    /** Buyer refund value that the original payments cannot fund and dispute_covered_money does not settle. Zero when fully payable or covered. buyer_refund_amount_money equals the tender_estimates total plus dispute_covered_money plus refund_shortfall_money. Create and confirm can refuse a shortfall with 409 LIMIT_EXCEEDED and maximum_money. They can also return 409 ACTION_NOT_ALLOWED with reason payment_disputed while a dispute holds the funds, or reason refund_unavailable when prior refunds exhaust the original payment balance for an original-payment refund. The refund_unavailable refusal omits maximum_money. Merchant only. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return CreateReturnPreviewResponseDataEligibilityResolutionRefundShortfallMoney
     */
    public function getRefundShortfallMoney(): CreateReturnPreviewResponseDataEligibilityResolutionRefundShortfallMoney { return $this->get('refund_shortfall_money'); }
    public function hasRefundShortfallMoney(): bool { return $this->has('refund_shortfall_money'); }
    /** Merchandise the buyer receives instead, up to 100. Send with `exchange` or `replacement`. [] (Value): {@see CreateReturnPreviewResponseDataEligibilityResolutionReplacementLineItemsItem}. A replacement item added to a return resolution, with its quantity and price totals.
     * @return list<CreateReturnPreviewResponseDataEligibilityResolutionReplacementLineItemsItem>
     */
    public function getReplacementLineItems(): array { return $this->get('replacement_line_items'); }
    public function hasReplacementLineItems(): bool { return $this->has('replacement_line_items'); }
    /** Total of the replacement items the buyer would receive. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return CreateReturnPreviewResponseDataEligibilityResolutionReplacementTotalMoney
     */
    public function getReplacementTotalMoney(): CreateReturnPreviewResponseDataEligibilityResolutionReplacementTotalMoney { return $this->get('replacement_total_money'); }
    public function hasReplacementTotalMoney(): bool { return $this->has('replacement_total_money'); }
    /** What the buyer gets for the approved quantity. Value enum: "refund", "exchange", "replacement", "store_credit", "no_monetary_action", "correction".
     * @return string
     */
    public function getResolutionType(): string { return $this->get('resolution_type'); }
    public function hasResolutionType(): bool { return $this->has('resolution_type'); }
    /** ID of the Return the resolution is for.
     * @return string
     */
    public function getReturnId(): string { return $this->get('return_id'); }
    public function hasReturnId(): bool { return $this->has('return_id'); }
    /** Value of the returned units the proposed resolution covers. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return CreateReturnPreviewResponseDataEligibilityResolutionReturnedTotalMoney
     */
    public function getReturnedTotalMoney(): CreateReturnPreviewResponseDataEligibilityResolutionReturnedTotalMoney { return $this->get('returned_total_money'); }
    public function hasReturnedTotalMoney(): bool { return $this->has('returned_total_money'); }
    /** Estimated amounts by original tender and refund destination. For a replacement return, the order that collected a payment share is the payment intent's order_id. For a gift card share, read each refund's order_id after the resolution runs. Empty when no amount is payable. [] (Value): {@see RefundTenderEstimate}. One original tender and its estimated share of a refund.
     * @return list<CreateReturnPreviewResponseDataEligibilityResolutionTenderEstimatesItemPaymentIntent|CreateReturnPreviewResponseDataEligibilityResolutionTenderEstimatesItemGiftCardRedemption|\stdClass>
     */
    public function getTenderEstimates(): array { return $this->get('tender_estimates'); }
    public function hasTenderEstimates(): bool { return $this->has('tender_estimates'); }
}
