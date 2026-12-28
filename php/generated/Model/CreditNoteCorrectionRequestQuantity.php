<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $quantity Positive whole units; fractional quantities are not supported. No more than the source line's remaining uncredited quantity. Credits that fraction of its remaining billed value, rounded half up once at line level. Earlier amount corrections reduce that remaining value without consuming quantity. A share that rounds to zero is rejected; use a larger quantity or a positive amount.
 * @property-read 'quantity'|string $type quantity credits whole units and requires quantity. amount credits a named figure and requires amount_money. The two are mutually exclusive.
 */
class CreditNoteCorrectionRequestQuantity extends \Flint\FlintObject
{
    protected const FIELDS = ['quantity', 'type'];
}
