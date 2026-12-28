<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $delivered_at When the digital goods were delivered, in RFC3339 format.
 * @property-read string|null $delivery_url HTTPS URL where the buyer can access the delivered digital goods. Omitted when the merchant hasn't set a valid link. `null` when the buyer no longer has download access, for example after the covered lines are refunded.
 */
class BuyerDigitalFulfillmentDetails extends \Flint\FlintObject
{
    protected const FIELDS = ['delivered_at', 'delivery_url'];
}
