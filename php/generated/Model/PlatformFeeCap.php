<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read array<string, \Flint\Model\Money>|null $fixed_fee_currency_options The fixed part of the cap per payment, keyed by currency code, added to the percentage part. Omitted when no currency has one. Only USD today.
 * @property-read array<string, \Flint\Model\Money> $maximum_fee_currency_options The maximum fee on one payment, keyed by currency code. Only USD today.
 * @property-read int|float $percent The percentage part of the cap, in percent: 2.5 means 2.5%. 0 when the cap is a fixed part alone.
 */
class PlatformFeeCap extends \Flint\FlintObject
{
    protected const FIELDS = ['fixed_fee_currency_options', 'maximum_fee_currency_options', 'percent'];
    protected const TYPES = [
        'fixed_fee_currency_options' => ['*' => \Flint\Model\Money::class],
        'maximum_fee_currency_options' => ['*' => \Flint\Model\Money::class],
    ] + parent::TYPES;
}
