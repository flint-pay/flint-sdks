<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<'shipment'|'pickup'|'local_delivery'|'digital'|'service'|string> $allowed_types Fulfillment types allowed for this item. Empty when fulfillment is not required.
 * @property-read 'none'|'required'|string $requirement Whether this item requires fulfillment.
 */
class OrderLineItemFulfillmentProfile extends \Flint\FlintObject
{
    protected const FIELDS = ['allowed_types', 'requirement'];
}
