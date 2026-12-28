<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $instructions Buyer-visible instructions for this method.
 * @property-read 'in_store'|'curbside'|'locker'|'other'|string|null $pickup_mode Required for pickup methods and rejected for other method types.
 * @property-read 'economy'|'standard'|'expedited'|'express'|'overnight'|'same_day'|'on_demand'|'scheduled'|string|null $service_level Buyer-visible service level. Shipment accepts economy, standard, expedited, express, overnight, same_day. Local delivery accepts on_demand, same_day, scheduled.
 */
class DeliveryMethodConfigurationPublicDetails extends \Flint\FlintObject
{
    protected const FIELDS = ['instructions', 'pickup_mode', 'service_level'];
}
