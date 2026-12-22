<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?list<OrderRefundPreviewLineAmount> $line_items
 * @property-read list<OrderRefundPreviewTenderEstimatesItemPaymentIntent|OrderRefundPreviewTenderEstimatesItemGiftCardRedemption|\stdClass> $tender_estimates
 * Presence-aware response; omitted optional fields return null. */
final class OrderRefundPreview extends Model {
    /** @param array{'line_items'?: list<mixed>, 'tender_estimates': list<mixed>, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('OrderRefundPreview')); }
    /** The amount for each line item in the request, in request order. Present when the request names line items. [] (Value): {@see OrderRefundPreviewLineAmount}. The current refund amount for one selected order line.
     * @return ?list<OrderRefundPreviewLineAmount>
     */
    public function getLineItems(): ?array { return $this->get('line_items'); }
    public function hasLineItems(): bool { return $this->has('line_items'); }
    /** The estimated amount for each original payment intent and gift card, in refund order. Their amounts add up to the refund total. Sum by tender_type for the totals that would return to the original payments and to the original gift cards. [] (Value): {@see RefundTenderEstimate}. One original tender and its estimated share of a refund.
     * @return list<OrderRefundPreviewTenderEstimatesItemPaymentIntent|OrderRefundPreviewTenderEstimatesItemGiftCardRedemption|\stdClass>
     */
    public function getTenderEstimates(): array { return $this->get('tender_estimates'); }
    public function hasTenderEstimates(): bool { return $this->has('tender_estimates'); }
}
