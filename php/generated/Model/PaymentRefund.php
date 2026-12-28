<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Amount refunded through this payment, including `refunded_tip_money`.
 * @property-read 'expired_or_canceled_card'|'lost_or_stolen_card'|'insufficient_funds'|'insufficient_available_balance'|'declined'|'merchant_request'|'payment_disputed'|'already_refunded'|'amount_exceeds_refundable'|'refund_abandoned'|'payment_refund_failed'|'payment_refund_not_attempted'|'refund_failed'|string|null $failure_reason Why a refund failed or a payment refund was canceled. Check the remaining refundable amount before retrying a failed or canceled refund. An active dispute blocks refunds on its payment. If the buyer won, their bank returned the disputed money. A payment_returned refund that failed with refund_abandoned can't be retried through Flint: the money is in your balance. Flint hasn't repaid the buyer. Repay them another way if you haven't already. Fix the cause, then create a new refund with a new idempotency key. Unknown provider values are returned as refund_failed.
 * @property-read \Flint\Model\ExpandedPaymentIntentSummary|null $payment_intent Present only when `expand` includes `payment_refunds.payment_intent`; `null` when expanded and there is no related payment intent.
 * @property-read string|null $payment_intent_id The payment this part of the refund returned money through.
 * @property-read \Flint\Model\Money|null $refunded_platform_fee_money The platform fee this payment refund returns to you, present when the payment carries a collected platform fee: its share when the refund was created with refund_platform_fee true, 0 when the partner app keeps the fee. Flint returns it once this payment refund succeeds. If this payment refund then fails, Flint doesn't take the returned fee back. See [Platform fees](/docs/guides/platform-fees).
 * @property-read \Flint\Model\Money $refunded_tip_money Share of `amount_money` that refunds tips.
 * @property-read list<\Flint\Model\SplitReversalReference>|null $split_reversals Fixed seller allocations on the payment, each naming its payment split and reversal. Present only when the payment has splits; an empty array means no seller share was allocated. Read PaymentSplit.reversals for status, shortfall, and reinstated amounts.
 * @property-read 'pending'|'requires_action'|'succeeded'|'failed'|'canceled'|string $status Status of this payment refund or tender allocation. A succeeded refund can still fail after a bank rejection. Parent status transitions send refund.succeeded, refund.partially_succeeded, or refund.failed; other public changes send refund.updated.
 * @property-read string|null $succeeded_at When this payment refund's `status` first became `succeeded`, as Flint recorded the processor's outcome. It keeps that time if the part fails and later succeeds again. The refund's `tender_allocations` entry for the same payment has the same value. Present only while `status` is `succeeded`.
 */
class PaymentRefund extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'failure_reason', 'payment_intent', 'payment_intent_id', 'refunded_platform_fee_money', 'refunded_tip_money', 'split_reversals', 'status', 'succeeded_at'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'payment_intent' => \Flint\Model\ExpandedPaymentIntentSummary::class,
        'refunded_platform_fee_money' => \Flint\Model\Money::class,
        'refunded_tip_money' => \Flint\Model\Money::class,
        'split_reversals' => [\Flint\Model\SplitReversalReference::class],
    ] + parent::TYPES;
}
