<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $key Your identifier for the claim that holds the stock.
 * @property-read 'merchant'|string $type Who holds the reservation.
 */
class InventoryReservationOwnerMerchant extends \Flint\FlintObject
{
    protected const FIELDS = ['key', 'type'];
}
