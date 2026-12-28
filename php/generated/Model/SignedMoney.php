<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $amount Signed amount in the currency's minor unit, such as cents for USD.
 * @property-read string $currency Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 */
class SignedMoney extends \Flint\FlintObject
{
    protected const FIELDS = ['amount', 'currency'];

    /** @return array{amount: int, currency: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
