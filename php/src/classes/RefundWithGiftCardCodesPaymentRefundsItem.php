<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read RefundWithGiftCardCodesPaymentRefundsItemAmountMoney $amount_money
 * @property-read ?string $failure_reason
 * @property-read ExpandedPaymentIntentSummary|null $payment_intent
 * @property-read ?string $payment_intent_id
 * @property-read ?RefundWithGiftCardCodesPaymentRefundsItemRefundedPlatformFeeMoney $refunded_platform_fee_money
 * @property-read RefundWithGiftCardCodesPaymentRefundsItemRefundedTipMoney $refunded_tip_money
 * @property-read ?list<RefundWithGiftCardCodesPaymentRefundsItemSplitReversalsItem> $split_reversals
 * @property-read string $status
 * @property-read ?string $succeeded_at
 * Presence-aware response; omitted optional fields return null. */
final class RefundWithGiftCardCodesPaymentRefundsItem extends Model {
    /** @param array{'amount_money': mixed, 'failure_reason'?: string, 'payment_intent'?: mixed, 'payment_intent_id'?: string, 'refunded_platform_fee_money'?: mixed, 'refunded_tip_money': mixed, 'split_reversals'?: list<mixed>, 'status': string, 'succeeded_at'?: string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('RefundWithGiftCardCodesPaymentRefundsItem')); }
    /** Amount refunded through this payment, including `refunded_tip_money`. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return RefundWithGiftCardCodesPaymentRefundsItemAmountMoney
     */
    public function getAmountMoney(): RefundWithGiftCardCodesPaymentRefundsItemAmountMoney { return $this->get('amount_money'); }
    public function hasAmountMoney(): bool { return $this->has('amount_money'); }
    /** Why a refund failed or a payment refund was canceled. Check the remaining refundable amount before retrying a failed or canceled refund. An active dispute blocks refunds on its payment. If the buyer won, their bank returned the disputed money. A payment_returned refund that failed with refund_abandoned can't be retried through Flint: the money is in your balance. Flint hasn't repaid the buyer. Repay them another way if you haven't already. Fix the cause, then create a new refund with a new idempotency key. Unknown provider values are returned as refund_failed. Value enum: "expired_or_canceled_card", "lost_or_stolen_card", "insufficient_funds", "insufficient_available_balance", "declined", "merchant_request", "payment_disputed", "already_refunded", "amount_exceeds_refundable", "refund_abandoned", "payment_refund_failed", "payment_refund_not_attempted", "refund_failed".
     * @return ?string
     */
    public function getFailureReason(): ?string { return $this->get('failure_reason'); }
    public function hasFailureReason(): bool { return $this->has('failure_reason'); }
    /**  anyOf[1] (Value): {@see ExpandedPaymentIntentSummary}. Present only when `expand` includes `payment_refunds.payment_intent`; `null` when expanded and there is no related payment intent. anyOf[2] (Value): null.
     * @return ExpandedPaymentIntentSummary|null
     */
    public function getPaymentIntent(): ExpandedPaymentIntentSummary|null { return $this->get('payment_intent'); }
    public function hasPaymentIntent(): bool { return $this->has('payment_intent'); }
    /** The payment this part of the refund returned money through.
     * @return ?string
     */
    public function getPaymentIntentId(): ?string { return $this->get('payment_intent_id'); }
    public function hasPaymentIntentId(): bool { return $this->has('payment_intent_id'); }
    /** The platform fee this payment refund returns to you, present when the payment carries a collected platform fee: its share when the refund was created with refund_platform_fee true, 0 when the partner app keeps the fee. Flint returns it once this payment refund succeeds. If this payment refund then fails, Flint doesn't take the returned fee back. See [Platform fees](/docs/guides/platform-fees). Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?RefundWithGiftCardCodesPaymentRefundsItemRefundedPlatformFeeMoney
     */
    public function getRefundedPlatformFeeMoney(): ?RefundWithGiftCardCodesPaymentRefundsItemRefundedPlatformFeeMoney { return $this->get('refunded_platform_fee_money'); }
    public function hasRefundedPlatformFeeMoney(): bool { return $this->has('refunded_platform_fee_money'); }
    /** Share of `amount_money` that refunds tips. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return RefundWithGiftCardCodesPaymentRefundsItemRefundedTipMoney
     */
    public function getRefundedTipMoney(): RefundWithGiftCardCodesPaymentRefundsItemRefundedTipMoney { return $this->get('refunded_tip_money'); }
    public function hasRefundedTipMoney(): bool { return $this->has('refunded_tip_money'); }
    /** Fixed seller allocations on the payment, each naming its payment split and reversal. Present only when the payment has splits; an empty array means no seller share was allocated. Read PaymentSplit.reversals for status, shortfall, and reinstated amounts. [] (Value): {@see RefundWithGiftCardCodesPaymentRefundsItemSplitReversalsItem}. A fixed allocation referencing a read-only reversal nested in a payment split. This reference has no independent lifecycle or write routes.
     * @return ?list<RefundWithGiftCardCodesPaymentRefundsItemSplitReversalsItem>
     */
    public function getSplitReversals(): ?array { return $this->get('split_reversals'); }
    public function hasSplitReversals(): bool { return $this->has('split_reversals'); }
    /** Status of this payment refund or tender allocation. A succeeded refund can still fail after a bank rejection. Parent status transitions send refund.succeeded, refund.partially_succeeded, or refund.failed; other public changes send refund.updated. Value enum: "pending", "requires_action", "succeeded", "failed", "canceled".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** When this payment refund's `status` first became `succeeded`, as Flint recorded the processor's outcome. It keeps that time if the part fails and later succeeds again. The refund's `tender_allocations` entry for the same payment has the same value. Present only while `status` is `succeeded`. Format: date-time.
     * @return ?string
     */
    public function getSucceededAt(): ?string { return $this->get('succeeded_at'); }
    public function hasSucceededAt(): bool { return $this->has('succeeded_at'); }
}
