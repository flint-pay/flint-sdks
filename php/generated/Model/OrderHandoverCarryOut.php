<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $location_id Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location.
 * @property-read 'carry_out'|string $type Selects whether goods are handed over at payment or held for pickup.
 */
class OrderHandoverCarryOut extends \Flint\FlintObject
{
    protected const FIELDS = ['location_id', 'type'];
}
