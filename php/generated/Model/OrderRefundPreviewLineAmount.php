<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The total for the selected line, including refunded tax. For a quantity target, use this as expected_amount_money when confirming the same quantity.
 * @property-read string $order_line_item_id ID of the selected order line.
 */
class OrderRefundPreviewLineAmount extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'order_line_item_id'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
