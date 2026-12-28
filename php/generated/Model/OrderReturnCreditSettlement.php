<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The amount of the credit applied to this order.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $return_id ID of the return that created this replacement order, the return the credit comes from.
 * @property-read string $return_resolution_id ID of the return resolution that issued the credit.
 */
class OrderReturnCreditSettlement extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'created_at', 'return_id', 'return_resolution_id'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
