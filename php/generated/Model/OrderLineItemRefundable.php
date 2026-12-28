<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $discount_money Remaining discount component.
 * @property-read int $quantity Whole-number units remaining for a quantity refund target; fractional quantities are not supported.
 * @property-read \Flint\Model\Money $subtotal_money Remaining subtotal before discounts and tax.
 * @property-read \Flint\Model\Money $tax_money Remaining tax component.
 * @property-read \Flint\Model\Money $total_money Remaining target total after discounts and tax.
 */
class OrderLineItemRefundable extends \Flint\FlintObject
{
    protected const FIELDS = ['discount_money', 'quantity', 'subtotal_money', 'tax_money', 'total_money'];
    protected const TYPES = [
        'discount_money' => \Flint\Model\Money::class,
        'subtotal_money' => \Flint\Model\Money::class,
        'tax_money' => \Flint\Model\Money::class,
        'total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
