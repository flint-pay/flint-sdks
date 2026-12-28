<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $purchase_refund_allocation_id ID of the pending purchase refund entry that holds the value.
 * @property-read string $refund_id ID of the pending refund that holds the value.
 * @property-read string $root_gift_card_id ID of the original card whose purchase is being refunded.
 * @property-read string $root_gift_card_load_id ID of the original funding load that is being refunded.
 * @property-read \Flint\Model\Money $value_money The unspent value held.
 */
class GiftCardPurchaseRefundValueHold extends \Flint\FlintObject
{
    protected const FIELDS = ['purchase_refund_allocation_id', 'refund_id', 'root_gift_card_id', 'root_gift_card_load_id', 'value_money'];
    protected const TYPES = [
        'value_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
