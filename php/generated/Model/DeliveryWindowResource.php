<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Price of delivery in this window.
 * @property-read string $delivery_window_id ID of this window. The buyer sends it to choose the window.
 * @property-read string $end_at End of this delivery window.
 * @property-read string $expires_at Last moment the buyer can choose this window. For a schedule_window method it is the preparation lead time before the window starts, or the same-day cutoff when that is earlier.
 * @property-read string $start_at Start of this delivery window.
 */
class DeliveryWindowResource extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'delivery_window_id', 'end_at', 'expires_at', 'start_at'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
