<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The admitted amount, or its final amount set at capture.
 * @property-read 'payment_not_completed'|'install_revoked'|'fully_reversed'|string|null $canceled_reason Present when status is canceled. Can gain values.
 * @property-read string $collecting_merchant_id The merchant of record that collected the payment.
 * @property-read string $created_at When the payment's create recorded the split.
 * @property-read string|null $description The collecting merchant's description, shown to the seller.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system. Shown to the seller. Exact, case-sensitive matching.
 * @property-read 'seller_cannot_receive'|'split_failed'|string|null $failure_reason Present when status is failed. Can gain values; unknown reasons use split_failed.
 * @property-read string|null $funds_available_at When the funds become available on Flint's balance. Null when Stripe has not reported it or the payment never succeeded. Can move later after a won dispute; frozen at release.
 * @property-read string $partner_app_id The collecting merchant's partner app.
 * @property-read string $partner_app_install_id The seller's install of the app.
 * @property-read string $payment_intent_id The collecting merchant's payment. Sellers can read the split, but not the payment.
 * @property-read string $payment_split_id Unique identifier for the split.
 * @property-read 'awaiting_payment'|'dispute_open'|'reversals_pending'|'awaiting_funds'|string|null $pending_reason Present when status is pending. Can gain values.
 * @property-read list<\Flint\Model\PaymentSplitReversal> $reversals Read-only nested children created by Flint, embedded whole. Empty when none. At most one per refund and one per dispute.
 * @property-read \Flint\Model\Money $reversed_money Reversals' total amount minus their reinstated amounts, capped at the split amount.
 * @property-read string $seller_merchant_id The merchant receiving the split.
 * @property-read \Flint\Model\Money $shortfall_money Reversed funds the collecting merchant covered for the seller, less reinstatements. The seller's net is amount_money minus reversed_money plus shortfall_money.
 * @property-read 'pending'|'processing'|'succeeded'|'failed'|'canceled'|string $status The split lifecycle status.
 * @property-read string|null $succeeded_at When the split reached the seller's balance. Present when succeeded.
 * @property-read string $updated_at When the split last changed.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 */
class PaymentSplit extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'canceled_reason', 'collecting_merchant_id', 'created_at', 'description', 'external_reference_id', 'failure_reason', 'funds_available_at', 'partner_app_id', 'partner_app_install_id', 'payment_intent_id', 'payment_split_id', 'pending_reason', 'reversals', 'reversed_money', 'seller_merchant_id', 'shortfall_money', 'status', 'succeeded_at', 'updated_at', 'version'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'reversals' => [\Flint\Model\PaymentSplitReversal::class],
        'reversed_money' => \Flint\Model\Money::class,
        'shortfall_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
