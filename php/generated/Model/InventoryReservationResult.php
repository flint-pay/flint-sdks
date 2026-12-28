<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\InventoryLevel> $inventory_levels Post-commit state of every level this command touched, so no follow-up read is needed. A replay returns the levels the original command produced.
 * @property-read \Flint\Model\InventoryReservation $inventory_reservation The inventory reservation.
 */
class InventoryReservationResult extends \Flint\FlintObject
{
    protected const FIELDS = ['inventory_levels', 'inventory_reservation'];
    protected const TYPES = [
        'inventory_levels' => [\Flint\Model\InventoryLevel::class],
        'inventory_reservation' => \Flint\Model\InventoryReservation::class,
    ] + parent::TYPES;
}
