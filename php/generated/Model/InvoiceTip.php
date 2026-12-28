<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money|null $amount_money Fixed tip amount, when the tip is set as an amount.
 * @property-read string|null $description Optional description that stays on the tip for your reporting.
 * @property-read string|null $name Optional name that stays on the tip for your reporting.
 * @property-read int|float|null $percent Tip percentage in percentage points, such as `18` for 18%, when the tip is set as a percent.
 */
class InvoiceTip extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'description', 'name', 'percent'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
