<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $expires_at RFC3339 timestamp.
 * @property-read string $inventory_reservation_id ID of the inventory reservation holding stock for the selection.
 * @property-read 'order'|string $owner_type Which kind of owner holds the reservation.
 * @property-read 'active'|'closed'|string $status Whether the reservation is still holding stock.
 */
class DeliveryInventoryReservationSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['expires_at', 'inventory_reservation_id', 'owner_type', 'status'];
}
