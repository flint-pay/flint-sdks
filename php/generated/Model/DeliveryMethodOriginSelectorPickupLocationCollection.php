<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $delivery_location_set_id ID of the delivery location set that names the Locations in the group.
 * @property-read string|null $delivery_location_set_revision_id ID of the location set revision in effect for this method revision.
 * @property-read string|null $location_id ID of the Location delivery starts from. Required for `fixed_location` and not allowed otherwise.
 * @property-read list<string>|null $location_ids IDs of the Locations in the group.
 * @property-read 'pickup_location_collection' $type Where delivery starts.
 */
class DeliveryMethodOriginSelectorPickupLocationCollection extends \Flint\FlintObject
{
    protected const FIELDS = ['delivery_location_set_id', 'delivery_location_set_revision_id', 'location_id', 'location_ids', 'type'];
}
