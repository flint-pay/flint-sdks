<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $order_id The order the gift card was sold on.
 * @property-read string $order_line_item_id The gift card line item the cash paid for. Name it in a `line_items` entry of the new refund.
 * @property-read string $payment_intent_id The payment the returned cash belongs to. Name it in the new refund.
 * @property-read string $purchase_refund_allocation_id ID of the gift card purchase refund allocation whose cash came back after it failed.
 * @property-read \Flint\Model\Money $returned_amount_money Cash that came back and funded no gift card.
 * @property-read string $settlement_allocation_id ID of the settlement allocation this entry draws on. Entries that share one describe the same pool, so their amounts aren't additive.
 * @property-read \Flint\Model\Money $source_pending_amount_money Cash on the whole settlement allocation that pending refunds hold.
 * @property-read \Flint\Model\Money $source_remaining_amount_money Cash left on the whole settlement allocation, including cash that pending refunds hold. Subtract `source_pending_amount_money` to find what you can refund now.
 */
class RefundUnissuedGiftCardRecovery extends \Flint\FlintObject
{
    protected const FIELDS = ['order_id', 'order_line_item_id', 'payment_intent_id', 'purchase_refund_allocation_id', 'returned_amount_money', 'settlement_allocation_id', 'source_pending_amount_money', 'source_remaining_amount_money'];
    protected const TYPES = [
        'returned_amount_money' => \Flint\Model\Money::class,
        'source_pending_amount_money' => \Flint\Model\Money::class,
        'source_remaining_amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
