<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $order_line_item_id The order line the units come off.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported. Whole line units requested for removal, including all components of a bundle unit.
 * @property-read \Flint\Model\Money $refund_money The part of total_money that would be refunded to the buyer.
 * @property-read int $removable_quantity Line units available to remove before this edit, in whole units because fractional quantities are not supported. Includes unassigned units and units in pending fulfillments with no active shipment. Every component must be available for a bundle unit.
 * @property-read \Flint\Model\Money $total_money The value of these units at the price the buyer paid, including their share of discounts and tax. Original quantity and pricing remain unchanged.
 */
class OrderEditRemoval extends \Flint\FlintObject
{
    protected const FIELDS = ['order_line_item_id', 'quantity', 'refund_money', 'removable_quantity', 'total_money'];
    protected const TYPES = [
        'refund_money' => \Flint\Model\Money::class,
        'total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
