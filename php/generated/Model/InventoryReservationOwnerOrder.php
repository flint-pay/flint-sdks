<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $order_id The order Flint holds the stock for. Absent only on a closed reservation whose order Flint can no longer identify.
 * @property-read 'order'|string $type Who holds the reservation.
 */
class InventoryReservationOwnerOrder extends \Flint\FlintObject
{
    protected const FIELDS = ['order_id', 'type'];
}
