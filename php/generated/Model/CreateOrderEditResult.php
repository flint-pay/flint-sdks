<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Order $order The order after the edit.
 * @property-read \Flint\Model\OrderEdit $order_edit The pending or completed edit, even when payment or refund processing is pending.
 * @property-read list<\Flint\Model\Refund> $refunds Refunds created so far. Empty for zero-value edits or while refund processing has not created them yet; refund.created follows when a refund is created.
 */
class CreateOrderEditResult extends \Flint\FlintObject
{
    protected const FIELDS = ['order', 'order_edit', 'refunds'];
    protected const TYPES = [
        'order' => \Flint\Model\Order::class,
        'order_edit' => \Flint\Model\OrderEdit::class,
        'refunds' => [\Flint\Model\Refund::class],
    ] + parent::TYPES;
}
