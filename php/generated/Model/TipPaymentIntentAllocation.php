<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The part of the tip this payment intent paid.
 * @property-read string $payment_intent_id ID of the payment intent that paid this part of the tip.
 */
class TipPaymentIntentAllocation extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'payment_intent_id'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
