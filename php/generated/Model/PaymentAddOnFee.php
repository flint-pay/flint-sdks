<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Amount of this fee. Added to the payment's `fee_money` on its balance transaction.
 * @property-read 'invoice_collection'|'subscription_collection'|'automatic_tax'|string $fee_type The Flint feature this fee pays for. A payment carries at most one of invoice_collection and subscription_collection. Can gain values: sum every entry rather than matching only the types you know.
 */
class PaymentAddOnFee extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'fee_type'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
