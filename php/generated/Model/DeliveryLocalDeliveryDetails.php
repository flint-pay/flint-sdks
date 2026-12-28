<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $instructions Buyer-facing instructions for this delivery service.
 * @property-read string|null $service_level Merchant's service-level label. Flint does not enforce the timing implied by the label.
 */
class DeliveryLocalDeliveryDetails extends \Flint\FlintObject
{
    protected const FIELDS = ['instructions', 'service_level'];
}
