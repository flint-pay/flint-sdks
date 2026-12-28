<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $discount_money Discount allocated to the refunded portion.
 * @property-read \Flint\Model\Money $subtotal_money Price of the refunded portion before discounts.
 * @property-read \Flint\Model\Money $tax_money Tax on the refunded portion.
 * @property-read \Flint\Model\Money $total_money What the refunded portion comes to before adjustments.
 */
class RefundLineItemAutomaticRefund extends \Flint\FlintObject
{
    protected const FIELDS = ['discount_money', 'subtotal_money', 'tax_money', 'total_money'];
    protected const TYPES = [
        'discount_money' => \Flint\Model\Money::class,
        'subtotal_money' => \Flint\Model\Money::class,
        'tax_money' => \Flint\Model\Money::class,
        'total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
