<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The fixed amount, in the quote's currency.
 * @property-read string|null $name Display name. Null when unset.
 */
class QuoteManualDiscount extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'name'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
