<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $additive_tax_money Tax added on top of prices, included in total_money.
 * @property-read \Flint\Model\Money $charge_money Total of the order's service charges after service-charge discounts.
 * @property-read \Flint\Model\Money $discount_money Total of order and line-item discounts. Service-charge discounts, such as free shipping, are not included; they reduce charge_money.
 * @property-read \Flint\Model\Money $inclusive_tax_money Tax already included in subtotal_money and charge_money. Informational; it is not added again to total_money.
 * @property-read \Flint\Model\Money|null $late_fee_money Invoice late fees after waivers. Included in total_money on order reads, lists, PayOrder responses, and order webhook snapshots. Omitted when there is no fee. Invoices omit it: their late fees are settlement_amounts.late_fee_money, excluded from the invoice's total_money.
 * @property-read \Flint\Model\Money $requested_tip_money Tip money included in the price. After payment, it includes the original settled tip. Each tip reports any refund in its refunded_money field.
 * @property-read \Flint\Model\Money $subtotal_money Sum of the line items' subtotal_money: prices with modifiers, before discounts. Lines with tax-inclusive prices include their tax here.
 * @property-read \Flint\Model\Money $tax_money Total tax, equal to additive_tax_money + inclusive_tax_money.
 * @property-read \Flint\Model\Money $total_money subtotal_money - discount_money + charge_money + additive_tax_money + requested_tip_money, floored at zero, plus any late_fee_money.
 */
class PricingAmounts extends \Flint\FlintObject
{
    protected const FIELDS = ['additive_tax_money', 'charge_money', 'discount_money', 'inclusive_tax_money', 'late_fee_money', 'requested_tip_money', 'subtotal_money', 'tax_money', 'total_money'];
    protected const TYPES = [
        'additive_tax_money' => \Flint\Model\Money::class,
        'charge_money' => \Flint\Model\Money::class,
        'discount_money' => \Flint\Model\Money::class,
        'inclusive_tax_money' => \Flint\Model\Money::class,
        'late_fee_money' => \Flint\Model\Money::class,
        'requested_tip_money' => \Flint\Model\Money::class,
        'subtotal_money' => \Flint\Model\Money::class,
        'tax_money' => \Flint\Model\Money::class,
        'total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
