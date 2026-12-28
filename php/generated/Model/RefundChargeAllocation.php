<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Total returned for this charge, including tax.
 * @property-read \Flint\Model\Money $discount_money Discount allocated to the refunded part of the charge. It does not increase the money returned.
 * @property-read string $order_charge_id ID of the refunded order charge.
 * @property-read string $order_id ID of the order containing the refunded charge.
 * @property-read \Flint\Model\Money $subtotal_money Charge amount returned excluding tax, after discounts.
 * @property-read \Flint\Model\Money $tax_money Tax returned for this charge under automatic or external tax. Included in amount_money.
 */
class RefundChargeAllocation extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'discount_money', 'order_charge_id', 'order_id', 'subtotal_money', 'tax_money'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'discount_money' => \Flint\Model\Money::class,
        'subtotal_money' => \Flint\Model\Money::class,
        'tax_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
