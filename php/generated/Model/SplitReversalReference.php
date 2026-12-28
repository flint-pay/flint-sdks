<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The amount fixed at allocation, unchanged by recovery or reinstatement.
 * @property-read string $payment_split_id The split whose seller share was allocated.
 * @property-read string $payment_split_reversal_id The reversal in PaymentSplit.reversals that records recovery status.
 */
class SplitReversalReference extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'payment_split_id', 'payment_split_reversal_id'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
