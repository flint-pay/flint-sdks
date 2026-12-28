<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $description Buyer-facing description of the delivery method. Omitted when the method has none.
 * @property-read string|null $name Buyer-facing name of the delivery method.
 * @property-read 'fixed'|'quoted'|string|null $price_type Whether the method charges a flat price or Flint works the price out for each delivery.
 * @property-read 'shipment'|'local_delivery'|string|null $type How the method delivers the items.
 */
class SubscriptionDeliveryMethodSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['description', 'name', 'price_type', 'type'];
}
