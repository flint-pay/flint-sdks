<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $location_id ID of the Location items leave from. Required for `fixed_location` and not allowed otherwise.
 * @property-read 'fixed_location'|'inventory_routing'|'method_origin'|string $type Where items under the profile leave from.
 */
class DeliveryProfileOriginPolicy extends \Flint\FlintObject
{
    protected const FIELDS = ['location_id', 'type'];
}
