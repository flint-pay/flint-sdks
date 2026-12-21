<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?list<OrderRefundPreviewLineAmount> $line_items
 * @property-read ?MoneyValue $original_gift_card_money
 * @property-read ?MoneyValue $original_payment_money
 * @property-read list<OrderRefundPreviewTenderEstimatesItemPaymentIntent|OrderRefundPreviewTenderEstimatesItemGiftCardRedemption|\stdClass>|null $tender_estimates
 * Presence-aware response; omitted optional fields return null. */
final class OrderRefundPreview extends Model {
    /** @param array{'line_items'?: list<mixed>, 'original_gift_card_money'?: mixed, 'original_payment_money'?: mixed, 'tender_estimates'?: list<mixed>, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('OrderRefundPreview')); }
    /** The amount for each line item in the request, in request order. Present when the request names line items. [] (Value): {@see OrderRefundPreviewLineAmount}. The current refund amount for one selected order line.
     * @return ?list<OrderRefundPreviewLineAmount>
     */
    public function getLineItems(): ?array { return $this->get('line_items'); }
    public function hasLineItems(): bool { return $this->has('line_items'); }
    /** The total that would return to the original gift cards. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getOriginalGiftCardMoney(): ?MoneyValue { return $this->get('original_gift_card_money'); }
    public function hasOriginalGiftCardMoney(): bool { return $this->has('original_gift_card_money'); }
    /** The total that would return to the original payments. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getOriginalPaymentMoney(): ?MoneyValue { return $this->get('original_payment_money'); }
    public function hasOriginalPaymentMoney(): bool { return $this->has('original_payment_money'); }
    /**  [] (Value): {@see RefundTenderEstimate}. One original tender and its estimated share of a return refund.
     * @return list<OrderRefundPreviewTenderEstimatesItemPaymentIntent|OrderRefundPreviewTenderEstimatesItemGiftCardRedemption|\stdClass>|null
     */
    public function getTenderEstimates(): ?array { return $this->get('tender_estimates'); }
    public function hasTenderEstimates(): bool { return $this->has('tender_estimates'); }
}
