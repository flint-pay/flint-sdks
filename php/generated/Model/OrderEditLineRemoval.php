<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $order_line_item_id The original order line whose units were removed.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported. Whole line units removed, without changing the original line quantity.
 * @property-read \Flint\Model\Money $refund_money The part of total_money refunded to the buyer, frozen when the edit was created.
 * @property-read \Flint\Model\Money $total_money The value of these units, including their original discount and tax shares, frozen when the edit was created. The order no longer owes it.
 */
class OrderEditLineRemoval extends \Flint\FlintObject
{
    protected const FIELDS = ['order_line_item_id', 'quantity', 'refund_money', 'total_money'];
    protected const TYPES = [
        'refund_money' => \Flint\Model\Money::class,
        'total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
