<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $location_id ID of the Location to measure from. Send either `location_id` or `method_origin`.
 * @property-read bool|null $method_origin Send `true` to measure from the origin of the delivery method. Send either `location_id` or `method_origin`.
 */
class DeliveryRadiusOrigin extends \Flint\FlintObject
{
    protected const FIELDS = ['location_id', 'method_origin'];
}
