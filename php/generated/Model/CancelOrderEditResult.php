<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Order $order The order after releasing the edit's holds.
 * @property-read \Flint\Model\OrderEdit $order_edit The edit after cancellation.
 */
class CancelOrderEditResult extends \Flint\FlintObject
{
    protected const FIELDS = ['order', 'order_edit'];
    protected const TYPES = [
        'order' => \Flint\Model\Order::class,
        'order_edit' => \Flint\Model\OrderEdit::class,
    ] + parent::TYPES;
}
