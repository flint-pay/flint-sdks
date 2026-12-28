<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The amount requested from the buyer, including any tip_money. Capturing doesn't change it: after a partial capture it still shows the requested amount, and captured_money shows what was collected. On a standalone payment intent, PATCH can change it only before the first confirmation attempt. An amount_money or tip_money change that leaves too little for stored splits returns LIMIT_EXCEEDED at the changed field with minimum_money.
 * @property-read \Flint\Model\BuyerPaymentErrorSummary|null $last_payment_error Most recent payment failure, when one is recorded.
 * @property-read \Flint\Model\BuyerPaymentCollection|null $payment_collection Client setup details for collecting this payment.
 * @property-read string $payment_intent_id Flint payment intent ID.
 * @property-read 'requires_payment_method'|'requires_confirmation'|'requires_action'|'processing'|'requires_capture'|'canceled'|'succeeded'|'expired'|string $status Lifecycle status. requires_payment_method covers both a new payment intent and one whose last attempt failed, so read last_payment_error with it. succeeded, canceled, and expired are final. Refunds and disputes never change status.
 * @property-read \Flint\Model\Money $tip_money Portion of this payment's amount allocated to a tip.
 */
class BuyerSelectableOrderPaymentIntent extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'last_payment_error', 'payment_collection', 'payment_intent_id', 'status', 'tip_money'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'last_payment_error' => \Flint\Model\BuyerPaymentErrorSummary::class,
        'payment_collection' => \Flint\Model\BuyerPaymentCollection::class,
        'tip_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
