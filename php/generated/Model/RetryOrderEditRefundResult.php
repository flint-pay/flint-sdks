<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\OrderEdit $order_edit The edit with its current unrefunded money and supported actions.
 * @property-read list<\Flint\Model\Refund> $refunds Refunds created by this retry attempt.
 */
class RetryOrderEditRefundResult extends \Flint\FlintObject
{
    protected const FIELDS = ['order_edit', 'refunds'];
    protected const TYPES = [
        'order_edit' => \Flint\Model\OrderEdit::class,
        'refunds' => [\Flint\Model\Refund::class],
    ] + parent::TYPES;
}
