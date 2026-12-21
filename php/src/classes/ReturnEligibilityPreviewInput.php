<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|\DateTimeInterface $evaluated_at
 * @property-read list<ReturnEligibilityPreviewLineItemInput|array<array-key, mixed>|\stdClass> $line_items
 * @property-read string $order_id
 * @property-read ReturnPolicyEvaluationInput|array<array-key, mixed>|\stdClass $policy_evaluation
 * @property-read array{'buyer_refund_amount_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'buyer_store_credit_amount_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'deduction_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'dispute_covered_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'refund_shortfall_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'returned_total_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'store_credit_destination': string, 'tender_estimates': list<ReturnRefundTenderEstimateInput|array<array-key, mixed>|\stdClass>, ...}|object|null $refund_estimate
 * @property-read ReturnEligibilitySelectionInput|array<array-key, mixed>|\stdClass $selection
 * @property-read string $status
 * @property-read list<ReturnResolutionUnavailabilityInput|array<array-key, mixed>|\stdClass> $unavailable_resolution_types
 * Presence-aware input; omitted fields throw when accessed. */
final class ReturnEligibilityPreviewInput extends Model {
    /** @param array{'evaluated_at': string|\DateTimeInterface, 'line_items': list<ReturnEligibilityPreviewLineItemInput|array<array-key, mixed>|\stdClass>, 'order_id': string, 'policy_evaluation': ReturnPolicyEvaluationInput|array<array-key, mixed>|\stdClass, 'refund_estimate': array{'buyer_refund_amount_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'buyer_store_credit_amount_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'deduction_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'dispute_covered_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'refund_shortfall_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'returned_total_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'store_credit_destination': string, 'tender_estimates': list<ReturnRefundTenderEstimateInput|array<array-key, mixed>|\stdClass>, ...}|object|null, 'selection': ReturnEligibilitySelectionInput|array<array-key, mixed>|\stdClass, 'status': string, 'unavailable_resolution_types'?: list<ReturnResolutionUnavailabilityInput|array<array-key, mixed>|\stdClass>, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ReturnEligibilityPreviewInput')); }
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When evaluated_at is omitted; use hasEvaluatedAt() or valueOrDefault().
     */
    public function getEvaluatedAt(): string|\DateTimeInterface { return $this->get('evaluated_at'); }
    public function hasEvaluatedAt(): bool { return $this->has('evaluated_at'); }
    /** Eligibility of each line asked about. [] (Value): {@see ReturnEligibilityPreviewLineItemInput}. Return eligibility for one order line item, with the line's details, suggested return reasons, and whether self-service returns are enabled.
     * @return list<ReturnEligibilityPreviewLineItemInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When line_items is omitted; use hasLineItems() or valueOrDefault().
     */
    public function getLineItems(): array { return $this->get('line_items'); }
    public function hasLineItems(): bool { return $this->has('line_items'); }
    /** ID of the Order the units come from. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * @return string
     * @throws SdkError When order_id is omitted; use hasOrderId() or valueOrDefault().
     */
    public function getOrderId(): string { return $this->get('order_id'); }
    public function hasOrderId(): bool { return $this->has('order_id'); }
    /** How the active return policies judged the lines. How a return policy evaluated a return request: overall status and reason, the policy revision used, and per-line results.
     * @return ReturnPolicyEvaluationInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When policy_evaluation is omitted; use hasPolicyEvaluation() or valueOrDefault().
     */
    public function getPolicyEvaluation(): mixed { return $this->get('policy_evaluation'); }
    public function hasPolicyEvaluation(): bool { return $this->has('policy_evaluation'); }
    /** Estimate for selected eligible quantities requested as refund, or with no requested resolution when refund is allowed. Also includes explicitly requested eligible store credit. Null when no selected line qualifies for refund or store credit. The store's inspection and its final decision can change the refund. Nothing is reserved. anyOf[1] (Value): {@see ReturnRefundEstimateInput}. Estimated refund for the selected eligible quantities. The store's inspection and its final decision can change the refund. Nothing is reserved. anyOf[2] (Value): null.
     * @return array{'buyer_refund_amount_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'buyer_store_credit_amount_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'deduction_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'dispute_covered_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'refund_shortfall_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'returned_total_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'store_credit_destination': string, 'tender_estimates': list<ReturnRefundTenderEstimateInput|array<array-key, mixed>|\stdClass>, ...}|object|null
     * @throws SdkError When refund_estimate is omitted; use hasRefundEstimate() or valueOrDefault().
     */
    public function getRefundEstimate(): mixed { return $this->get('refund_estimate'); }
    public function hasRefundEstimate(): bool { return $this->has('refund_estimate'); }
    /** The selection the preview was run for. Which order lines to check for return eligibility: all remaining fulfilled lines, or a specific list of lines.
     * @return ReturnEligibilitySelectionInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When selection is omitted; use hasSelection() or valueOrDefault().
     */
    public function getSelection(): mixed { return $this->get('selection'); }
    public function hasSelection(): bool { return $this->has('selection'); }
    /** Overall result for the selection. `review_required` when the lines differ. Value enum: "eligible", "ineligible", "review_required".
     * @return string
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** Resolutions the order's current payments cannot fund, regardless of return policy. Empty when payments allow every resolution type. A type excluded only by policy may still be available through a merchant_discretion override. [] (Value): {@see ReturnResolutionUnavailabilityInput}. One resolution type the order's current payments rule out.
     * @return list<ReturnResolutionUnavailabilityInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When unavailable_resolution_types is omitted; use hasUnavailableResolutionTypes() or valueOrDefault().
     */
    public function getUnavailableResolutionTypes(): array { return $this->get('unavailable_resolution_types'); }
    public function hasUnavailableResolutionTypes(): bool { return $this->has('unavailable_resolution_types'); }
}
