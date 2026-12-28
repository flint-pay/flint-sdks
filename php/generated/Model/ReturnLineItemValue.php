<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $discount_money Discount on the returned units.
 * @property-read \Flint\Model\Money $subtotal_money Subtotal of the returned units, before discount and tax.
 * @property-read \Flint\Model\Money $tax_money Tax on the returned units.
 * @property-read \Flint\Model\Money $total_money Subtotal minus discount, plus tax.
 * @property-read \Flint\Model\Money $unit_price_money Price of one returned unit.
 */
class ReturnLineItemValue extends \Flint\FlintObject
{
    protected const FIELDS = ['discount_money', 'subtotal_money', 'tax_money', 'total_money', 'unit_price_money'];
    protected const TYPES = [
        'discount_money' => \Flint\Model\Money::class,
        'subtotal_money' => \Flint\Model\Money::class,
        'tax_money' => \Flint\Model\Money::class,
        'total_money' => \Flint\Model\Money::class,
        'unit_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
