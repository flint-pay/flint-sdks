<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<OrderRefundPreviewLineAmountInput|array<array-key, mixed>|\stdClass> $line_items
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $original_gift_card_money
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $original_payment_money
 * @property-read list<RefundTenderEstimateInput|array<array-key, mixed>|\stdClass> $tender_estimates
 * Presence-aware input; omitted fields throw when accessed. */
final class OrderRefundPreviewInput extends Model {
    /** @param array{'line_items'?: list<OrderRefundPreviewLineAmountInput|array<array-key, mixed>|\stdClass>, 'original_gift_card_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'original_payment_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'tender_estimates'?: list<RefundTenderEstimateInput|array<array-key, mixed>|\stdClass>, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('OrderRefundPreviewInput')); }
    /** The amount for each line item in the request, in request order. Present when the request names line items. [] (Value): {@see OrderRefundPreviewLineAmountInput}. The current refund amount for one selected order line.
     * @return list<OrderRefundPreviewLineAmountInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When line_items is omitted; use hasLineItems() or valueOrDefault().
     */
    public function getLineItems(): array { return $this->get('line_items'); }
    public function hasLineItems(): bool { return $this->has('line_items'); }
    /** The total that would return to the original gift cards. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When original_gift_card_money is omitted; use hasOriginalGiftCardMoney() or valueOrDefault().
     */
    public function getOriginalGiftCardMoney(): mixed { return $this->get('original_gift_card_money'); }
    public function hasOriginalGiftCardMoney(): bool { return $this->has('original_gift_card_money'); }
    /** The total that would return to the original payments. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When original_payment_money is omitted; use hasOriginalPaymentMoney() or valueOrDefault().
     */
    public function getOriginalPaymentMoney(): mixed { return $this->get('original_payment_money'); }
    public function hasOriginalPaymentMoney(): bool { return $this->has('original_payment_money'); }
    /**  [] (Value): {@see RefundTenderEstimateInput}. One original tender and its estimated share of a return refund.
     * @return list<RefundTenderEstimateInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When tender_estimates is omitted; use hasTenderEstimates() or valueOrDefault().
     */
    public function getTenderEstimates(): array { return $this->get('tender_estimates'); }
    public function hasTenderEstimates(): bool { return $this->has('tender_estimates'); }
}
