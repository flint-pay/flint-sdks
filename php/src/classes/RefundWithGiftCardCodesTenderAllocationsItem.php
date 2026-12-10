<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read RefundWithGiftCardCodesTenderAllocationsItemAmountMoney $amount_money
 * @property-read ?string $destination
 * @property-read ?list<RefundWithGiftCardCodesTenderAllocationsItemDestinationCardsItem> $destination_cards
 * @property-read ?string $failure_reason
 * @property-read ?string $gift_card_id
 * @property-read ?string $gift_card_redemption_id
 * @property-read ?string $payment_intent_id
 * @property-read string $refund_allocation_id
 * @property-read RefundWithGiftCardCodesTenderAllocationsItemRefundedTipMoney $refunded_tip_money
 * @property-read string $status
 * @property-read ?string $succeeded_at
 * @property-read string $tender_type
 * Presence-aware response; omitted optional fields return null. */
final class RefundWithGiftCardCodesTenderAllocationsItem extends Model {
    /** @param array{'amount_money': mixed, 'destination'?: string, 'destination_cards'?: list<mixed>, 'failure_reason'?: string, 'gift_card_id'?: string, 'gift_card_redemption_id'?: string, 'payment_intent_id'?: string, 'refund_allocation_id': string, 'refunded_tip_money': mixed, 'status': string, 'succeeded_at'?: string, 'tender_type': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('RefundWithGiftCardCodesTenderAllocationsItem')); }
    /** Amount of the refund that went to this tender, including `refunded_tip_money`. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return RefundWithGiftCardCodesTenderAllocationsItemAmountMoney
     */
    public function getAmountMoney(): RefundWithGiftCardCodesTenderAllocationsItemAmountMoney { return $this->get('amount_money'); }
    public function hasAmountMoney(): bool { return $this->has('amount_money'); }
    /** Where this allocation is refunded. original returns value to the tender that paid; new_gift_card issues new Flint gift cards. Payment intent store credit requires a succeeded USD card, Apple Pay, Google Pay, or Link payment that belongs to an order, with no open inquiry, open chargeback, or lost chargeback. Affirm, ACH debit, other payment options, non-USD payments, and payments without an order return INVALID_REQUEST with a NOT_ALLOWED detail. Inquiries and chargebacks use the dispute refusal for store credit. Gift card redemption destinations are unaffected by the payment restrictions. Default: "original". Value enum: "original", "new_gift_card".
     * @return ?string
     */
    public function getDestination(): ?string { return $this->get('destination'); }
    public function hasDestination(): bool { return $this->has('destination'); }
    /** The gift cards that received this allocation's value, with the amount each received. Absent when the value went back to a payment. [] (Value): {@see RefundWithGiftCardCodesTenderAllocationsItemDestinationCardsItem}. A gift card that received part of a refund, with the amount credited.
     * @return ?list<RefundWithGiftCardCodesTenderAllocationsItemDestinationCardsItem>
     */
    public function getDestinationCards(): ?array { return $this->get('destination_cards'); }
    public function hasDestinationCards(): bool { return $this->has('destination_cards'); }
    /** Why a refund failed or a payment refund was canceled. Check the remaining refundable amount before retrying a failed or canceled refund. An active dispute blocks refunds on its payment. If the buyer won, their bank returned the disputed money. A payment_returned refund that failed with refund_abandoned can't be retried through Flint: the money is in your balance. Flint hasn't repaid the buyer. Repay them another way if you haven't already. Fix the cause, then create a new refund with a new idempotency key. Unknown provider values are returned as refund_failed. Value enum: "expired_or_canceled_card", "lost_or_stolen_card", "insufficient_funds", "insufficient_available_balance", "declined", "merchant_request", "payment_disputed", "already_refunded", "amount_exceeds_refundable", "refund_abandoned", "payment_refund_failed", "payment_refund_not_attempted", "refund_failed".
     * @return ?string
     */
    public function getFailureReason(): ?string { return $this->get('failure_reason'); }
    public function hasFailureReason(): bool { return $this->has('failure_reason'); }
    /** The gift card whose redemption this allocation refunded. Present when `tender_type` is `gift_card_redemption`.
     * @return ?string
     */
    public function getGiftCardId(): ?string { return $this->get('gift_card_id'); }
    public function hasGiftCardId(): bool { return $this->has('gift_card_id'); }
    /** The gift card redemption this allocation refunded. Present when `tender_type` is `gift_card_redemption`.
     * @return ?string
     */
    public function getGiftCardRedemptionId(): ?string { return $this->get('gift_card_redemption_id'); }
    public function hasGiftCardRedemptionId(): bool { return $this->has('gift_card_redemption_id'); }
    /** The payment this allocation refunded. Present when `tender_type` is `payment_intent`.
     * @return ?string
     */
    public function getPaymentIntentId(): ?string { return $this->get('payment_intent_id'); }
    public function hasPaymentIntentId(): bool { return $this->has('payment_intent_id'); }
    /** Unique identifier for this tender allocation, prefixed `rta_`.
     * @return string
     */
    public function getRefundAllocationId(): string { return $this->get('refund_allocation_id'); }
    public function hasRefundAllocationId(): bool { return $this->has('refund_allocation_id'); }
    /** Share of this allocation's `amount_money` that refunds tips. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return RefundWithGiftCardCodesTenderAllocationsItemRefundedTipMoney
     */
    public function getRefundedTipMoney(): RefundWithGiftCardCodesTenderAllocationsItemRefundedTipMoney { return $this->get('refunded_tip_money'); }
    public function hasRefundedTipMoney(): bool { return $this->has('refunded_tip_money'); }
    /** Status of this payment refund or tender allocation. A succeeded refund can still fail after a bank rejection. Parent status transitions send refund.succeeded, refund.partially_succeeded, or refund.failed; other public changes send refund.updated. Value enum: "pending", "requires_action", "succeeded", "failed", "canceled".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** When this tender's `status` first became `succeeded`. Gift card credit and store credit (`destination` `new_gift_card`) succeed when the refund is created. A `payment_intent` tender with `destination` `original` has the same value as its `payment_refunds` entry; store credit has no `payment_refunds` entry. Tax reports use it as `refund_succeeded_at` on the rows for this tender. Present only while `status` is `succeeded`. Format: date-time.
     * @return ?string
     */
    public function getSucceededAt(): ?string { return $this->get('succeeded_at'); }
    public function hasSucceededAt(): bool { return $this->has('succeeded_at'); }
    /** Which kind of original tender this allocation refunded. Value enum: "payment_intent", "gift_card_redemption".
     * @return string
     */
    public function getTenderType(): string { return $this->get('tender_type'); }
    public function hasTenderType(): bool { return $this->has('tender_type'); }
}
