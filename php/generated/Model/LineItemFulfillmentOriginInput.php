<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $location_id ID of the location the item ships from. Required for `fixed_location`; not accepted for other policies.
 * @property-read 'fixed_location'|'inventory_routing'|'method_origin'|string $origin_policy_type How Flint picks the location the item ships from.
 */
class LineItemFulfillmentOriginInput extends \Flint\FlintObject
{
    protected const FIELDS = ['location_id', 'origin_policy_type'];
}
