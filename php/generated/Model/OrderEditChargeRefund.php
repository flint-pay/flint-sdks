<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The charge value released. The order no longer owes it.
 * @property-read string $order_charge_id The order charge whose value is released.
 * @property-read \Flint\Model\Money $refund_money The part of amount_money refunded to the buyer.
 */
class OrderEditChargeRefund extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'order_charge_id', 'refund_money'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'refund_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
