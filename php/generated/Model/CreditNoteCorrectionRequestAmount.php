<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Positive billed value to credit in the invoice currency, no more than the frozen source line's remaining value. Consumes proportional remaining tax and discount without consuming quantity; later quantity corrections use the reduced remaining value.
 * @property-read 'amount'|string $type quantity credits whole units and requires quantity. amount credits a named figure and requires amount_money. The two are mutually exclusive.
 */
class CreditNoteCorrectionRequestAmount extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'type'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
