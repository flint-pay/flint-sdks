<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<OrderRefundPreviewLineAmountInput|array<array-key, mixed>|\stdClass> $line_items
 * @property-read list<RefundTenderEstimateInput|array<array-key, mixed>|\stdClass> $tender_estimates
 * Presence-aware input; omitted fields throw when accessed. */
final class OrderRefundPreviewInput extends Model {
    /** @param array{'line_items'?: list<OrderRefundPreviewLineAmountInput|array<array-key, mixed>|\stdClass>, 'tender_estimates': list<RefundTenderEstimateInput|array<array-key, mixed>|\stdClass>, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('OrderRefundPreviewInput')); }
    /** The amount for each line item in the request, in request order. Present when the request names line items. [] (Value): {@see OrderRefundPreviewLineAmountInput}. The current refund amount for one selected order line.
     * @return list<OrderRefundPreviewLineAmountInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When line_items is omitted; use hasLineItems() or valueOrDefault().
     */
    public function getLineItems(): array { return $this->get('line_items'); }
    public function hasLineItems(): bool { return $this->has('line_items'); }
    /** The estimated amount for each original payment intent and gift card, in refund order. Their amounts add up to the refund total. Sum by tender_type for the totals that would return to the original payments and to the original gift cards. [] (Value): {@see RefundTenderEstimateInput}. One original tender and its estimated share of a refund.
     * @return list<RefundTenderEstimateInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When tender_estimates is omitted; use hasTenderEstimates() or valueOrDefault().
     */
    public function getTenderEstimates(): array { return $this->get('tender_estimates'); }
    public function hasTenderEstimates(): bool { return $this->has('tender_estimates'); }
}
