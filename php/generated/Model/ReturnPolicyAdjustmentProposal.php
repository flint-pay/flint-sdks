<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'return_shipping_fee'|'restocking_fee'|'other_fee'|'goodwill_credit'|'price_correction'|'other'|string $adjustment_type What the fee or credit is for.
 * @property-read int|null $based_on_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read \Flint\Model\Money|null $calculated_amount_money The amount worked out for the line's returned quantity.
 * @property-read 'flat'|'percent'|string $calculation_type How the amount is worked out.
 * @property-read \Flint\Model\Money|null $flat_money Fixed amount proposed for the line, whatever the quantity.
 * @property-read int|float|null $percent Percentage points of the returned units' subtotal, such as `10` for 10%.
 * @property-read 'deduction'|'credit'|string $value_effect Whether the amount reduces or increases what the buyer receives.
 */
class ReturnPolicyAdjustmentProposal extends \Flint\FlintObject
{
    protected const FIELDS = ['adjustment_type', 'based_on_quantity', 'calculated_amount_money', 'calculation_type', 'flat_money', 'percent', 'value_effect'];
    protected const TYPES = [
        'calculated_amount_money' => \Flint\Model\Money::class,
        'flat_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
