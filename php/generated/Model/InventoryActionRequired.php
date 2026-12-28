<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<string> $inventory_reservation_line_ids IDs of the reservation lines that need action.
 * @property-read 'inventory_shortage'|'hold_expired'|'payment_pending'|'other'|string $reason Why the reservation needs action.
 */
class InventoryActionRequired extends \Flint\FlintObject
{
    protected const FIELDS = ['inventory_reservation_line_ids', 'reason'];
}
