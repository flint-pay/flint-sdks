<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read OrderReadSettlementAmountsDisputeLostMoney $dispute_lost_money
 * @property-read OrderReadSettlementAmountsDisputedMoney $disputed_money
 * @property-read ?OrderReadSettlementAmountsExchangeRefundableMoney $exchange_refundable_money
 * @property-read OrderReadSettlementAmountsNetCollectedMoney $net_collected_money
 * @property-read OrderReadSettlementAmountsOverpaidMoney $overpaid_money
 * @property-read ?OrderReadSettlementAmountsPendingRefundMoney $pending_refund_money
 * @property-read OrderReadSettlementAmountsReleasedMoney $released_money
 * @property-read ?OrderReadSettlementAmountsRemainingRefundableMoney $remaining_refundable_money
 * @property-read OrderReadSettlementAmountsRemovedMoney $removed_money
 * @property-read OrderReadSettlementAmountsSettledTipMoney $settled_tip_money
 * @property-read ?OrderReadSettlementAmountsSubscriptionCreditRefundableMoney $subscription_credit_refundable_money
 * @property-read OrderReadSettlementAmountsOutstandingMoney $outstanding_money
 * @property-read OrderReadSettlementAmountsPaidMoney $paid_money
 * @property-read OrderReadSettlementAmountsRefundedMoney $refunded_money
 * @property-read OrderReadSettlementAmountsWrittenOffMoney $written_off_money
 * @property-read ?MoneyValue $net_dispute_lost_money
 * Presence-aware response; omitted optional fields return null. */
final class OrderReadSettlementAmounts extends Model {
    /** @param array{'dispute_lost_money': mixed, 'disputed_money': mixed, 'exchange_refundable_money'?: mixed, 'net_collected_money': mixed, 'overpaid_money': mixed, 'pending_refund_money'?: mixed, 'released_money': mixed, 'remaining_refundable_money'?: mixed, 'removed_money': mixed, 'settled_tip_money': mixed, 'subscription_credit_refundable_money'?: mixed, 'outstanding_money': mixed, 'paid_money': mixed, 'refunded_money': mixed, 'written_off_money': mixed, 'net_dispute_lost_money'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('OrderReadSettlementAmounts')); }
    /** Principal lost to chargebacks on counted order payments. A later win removes that dispute from this amount. Excludes dispute fees and does not reopen outstanding_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return OrderReadSettlementAmountsDisputeLostMoney
     */
    public function getDisputeLostMoney(): OrderReadSettlementAmountsDisputeLostMoney { return $this->get('dispute_lost_money'); }
    public function hasDisputeLostMoney(): bool { return $this->has('dispute_lost_money'); }
    /** Principal of open chargebacks on counted order payments. Inquiries and disputes on payment_returned payments contribute zero. Open disputes do not reduce net_collected_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return OrderReadSettlementAmountsDisputedMoney
     */
    public function getDisputedMoney(): OrderReadSettlementAmountsDisputedMoney { return $this->get('disputed_money'); }
    public function hasDisputedMoney(): bool { return $this->has('disputed_money'); }
    /** Remaining money available for an order refund when an exchange affects the order. Excludes return credit and payments reserved for processing refunds or applied to the exchange. Present on affected order reads, including when the amount is zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?OrderReadSettlementAmountsExchangeRefundableMoney
     */
    public function getExchangeRefundableMoney(): ?OrderReadSettlementAmountsExchangeRefundableMoney { return $this->get('exchange_refundable_money'); }
    public function hasExchangeRefundableMoney(): bool { return $this->has('exchange_refundable_money'); }
    /** Collected principal: paid_money minus refunded_money minus dispute_lost_money. Can be negative when refunds and lost disputes exceed payments. Excludes processing and dispute fees; open disputes do not reduce this amount. Signed monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return OrderReadSettlementAmountsNetCollectedMoney
     */
    public function getNetCollectedMoney(): OrderReadSettlementAmountsNetCollectedMoney { return $this->get('net_collected_money'); }
    public function hasNetCollectedMoney(): bool { return $this->has('net_collected_money'); }
    /** Money collected beyond what the order is owed and still held: not refunded and not taken back by a lost dispute or bank return. Write-offs do not create overpayments, and neither does value order edits removed: an edit's unrefunded_money reports what it still owes the buyer. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return OrderReadSettlementAmountsOverpaidMoney
     */
    public function getOverpaidMoney(): OrderReadSettlementAmountsOverpaidMoney { return $this->get('overpaid_money'); }
    public function hasOverpaidMoney(): bool { return $this->has('overpaid_money'); }
    /** Collected order money reserved for refunds that are still processing. It reduces what can be refunded as soon as Flint records the refund. Present when the amount is greater than zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?OrderReadSettlementAmountsPendingRefundMoney
     */
    public function getPendingRefundMoney(): ?OrderReadSettlementAmountsPendingRefundMoney { return $this->get('pending_refund_money'); }
    public function hasPendingRefundMoney(): bool { return $this->has('pending_refund_money'); }
    /** Authorized money a final capture released instead of collecting, which the order no longer owes. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return OrderReadSettlementAmountsReleasedMoney
     */
    public function getReleasedMoney(): OrderReadSettlementAmountsReleasedMoney { return $this->get('released_money'); }
    public function hasReleasedMoney(): bool { return $this->has('released_money'); }
    /** Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?OrderReadSettlementAmountsRemainingRefundableMoney
     */
    public function getRemainingRefundableMoney(): ?OrderReadSettlementAmountsRemainingRefundableMoney { return $this->get('remaining_refundable_money'); }
    public function hasRemainingRefundableMoney(): bool { return $this->has('remaining_refundable_money'); }
    /** Value order edits removed from the order, which it no longer owes: removed units' value plus each edit's charge_refunds[].amount_money, whether that value was refunded or applied to lines the edit added. This reduces outstanding_money without changing paid_money or refunded_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return OrderReadSettlementAmountsRemovedMoney
     */
    public function getRemovedMoney(): OrderReadSettlementAmountsRemovedMoney { return $this->get('removed_money'); }
    public function hasRemovedMoney(): bool { return $this->has('removed_money'); }
    /** Portion of the collected money settled as tips. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return OrderReadSettlementAmountsSettledTipMoney
     */
    public function getSettledTipMoney(): OrderReadSettlementAmountsSettledTipMoney { return $this->get('settled_tip_money'); }
    public function hasSettledTipMoney(): bool { return $this->has('settled_tip_money'); }
    /** Remaining money available for an order refund while the order funds a subscription renewal or change. Excludes money reserved for the credit, exchanges, and processing refunds. Present on affected order reads, including when the amount is zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?OrderReadSettlementAmountsSubscriptionCreditRefundableMoney
     */
    public function getSubscriptionCreditRefundableMoney(): ?OrderReadSettlementAmountsSubscriptionCreditRefundableMoney { return $this->get('subscription_credit_refundable_money'); }
    public function hasSubscriptionCreditRefundableMoney(): bool { return $this->has('subscription_credit_refundable_money'); }
    /** Money still owed on the bill, never below zero. Refunds return money already collected and do not add to it. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return OrderReadSettlementAmountsOutstandingMoney
     */
    public function getOutstandingMoney(): OrderReadSettlementAmountsOutstandingMoney { return $this->get('outstanding_money'); }
    public function hasOutstandingMoney(): bool { return $this->has('outstanding_money'); }
    /** Money collected toward the bill, net of reversed payments. Excludes written-off debt. On orders, dispute losses do not reduce this amount. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return OrderReadSettlementAmountsPaidMoney
     */
    public function getPaidMoney(): OrderReadSettlementAmountsPaidMoney { return $this->get('paid_money'); }
    public function hasPaidMoney(): bool { return $this->has('paid_money'); }
    /** Money returned to the buyer from what was collected toward the bill. On orders, this counts successful refunds. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return OrderReadSettlementAmountsRefundedMoney
     */
    public function getRefundedMoney(): OrderReadSettlementAmountsRefundedMoney { return $this->get('refunded_money'); }
    public function hasRefundedMoney(): bool { return $this->has('refunded_money'); }
    /** Owed money waived as uncollectible. Reduces outstanding_money without increasing paid_money or net_collected_money. Cannot be refunded or used to fund an exchange. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return OrderReadSettlementAmountsWrittenOffMoney
     */
    public function getWrittenOffMoney(): OrderReadSettlementAmountsWrittenOffMoney { return $this->get('written_off_money'); }
    public function hasWrittenOffMoney(): bool { return $this->has('written_off_money'); }
    /** Principal lost to disputes and bank returns on counted order payments, less confirmed reinstatements. An unverified case contributes its full counted loss. Available on buyer order reads with a recorded loss. Use dispute_lost_money when this field is absent. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getNetDisputeLostMoney(): ?MoneyValue { return $this->get('net_dispute_lost_money'); }
    public function hasNetDisputeLostMoney(): bool { return $this->has('net_dispute_lost_money'); }
}
