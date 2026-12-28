<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool|null $enabled Whether Flint completes dispatched shipment fulfillments automatically. Flint skips shipments with a carrier exception, delivery attempt, or return to sender.
 * @property-read int|null $grace_period_days Number of 24-hour days to wait after the delivery estimate. Set to 0 to make the shipment due at the estimate. Changes apply to shipments already dispatched.
 */
class AutomaticShipmentCompletionSettings extends \Flint\FlintObject
{
    protected const FIELDS = ['enabled', 'grace_period_days'];
}
