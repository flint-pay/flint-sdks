<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Amount of the refund that went to this tender, including `refunded_tip_money`.
 * @property-read 'original'|'new_gift_card'|string|null $destination Where this allocation is refunded. original returns value to the tender that paid; new_gift_card issues new Flint gift cards. Payment intent store credit requires a succeeded USD card, Apple Pay, Google Pay, or Link payment that belongs to an order, with no open inquiry, open chargeback, or lost chargeback. Affirm, ACH debit, other payment options, non-USD payments, and payments without an order return INVALID_REQUEST with a NOT_ALLOWED detail. Inquiries and chargebacks use the dispute refusal for store credit. Gift card redemption destinations are unaffected by the payment restrictions.
 * @property-read list<\Flint\Model\RefundGiftCardDestination>|null $destination_cards The gift cards that received this allocation's value, with the amount each received. Absent when the value went back to a payment.
 * @property-read 'expired_or_canceled_card'|'lost_or_stolen_card'|'insufficient_funds'|'insufficient_available_balance'|'declined'|'merchant_request'|'payment_disputed'|'already_refunded'|'amount_exceeds_refundable'|'refund_abandoned'|'payment_refund_failed'|'payment_refund_not_attempted'|'refund_failed'|string|null $failure_reason Why a refund failed or a payment refund was canceled. Check the remaining refundable amount before retrying a failed or canceled refund. An active dispute blocks refunds on its payment. If the buyer won, their bank returned the disputed money. A payment_returned refund that failed with refund_abandoned can't be retried through Flint: the money is in your balance. Flint hasn't repaid the buyer. Repay them another way if you haven't already. Fix the cause, then create a new refund with a new idempotency key. Unknown provider values are returned as refund_failed.
 * @property-read string|null $gift_card_id The gift card whose redemption this allocation refunded. Present when `tender_type` is `gift_card_redemption`.
 * @property-read string|null $gift_card_redemption_id The gift card redemption this allocation refunded. Present when `tender_type` is `gift_card_redemption`.
 * @property-read string|null $payment_intent_id The payment this allocation refunded. Present when `tender_type` is `payment_intent`.
 * @property-read string $refund_allocation_id Unique identifier for this tender allocation, prefixed `rta_`.
 * @property-read \Flint\Model\Money $refunded_tip_money Share of this allocation's `amount_money` that refunds tips.
 * @property-read 'pending'|'requires_action'|'succeeded'|'failed'|'canceled'|string $status Status of this payment refund or tender allocation. A succeeded refund can still fail after a bank rejection. Parent status transitions send refund.succeeded, refund.partially_succeeded, or refund.failed; other public changes send refund.updated.
 * @property-read string|null $succeeded_at When this tender's `status` first became `succeeded`. Gift card credit and store credit (`destination` `new_gift_card`) succeed when the refund is created. A `payment_intent` tender with `destination` `original` has the same value as its `payment_refunds` entry; store credit has no `payment_refunds` entry. Tax reports use it as `refund_succeeded_at` on the rows for this tender. Present only while `status` is `succeeded`.
 * @property-read 'payment_intent'|'gift_card_redemption'|string $tender_type Which kind of original tender this allocation refunded.
 */
class RefundTenderAllocation extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'destination', 'destination_cards', 'failure_reason', 'gift_card_id', 'gift_card_redemption_id', 'payment_intent_id', 'refund_allocation_id', 'refunded_tip_money', 'status', 'succeeded_at', 'tender_type'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'destination_cards' => [\Flint\Model\RefundGiftCardDestination::class],
        'refunded_tip_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
