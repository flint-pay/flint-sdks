<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $delivered_at When the digital goods were delivered, in RFC3339 format.
 * @property-read string|null $delivery_url URL where the recipient can access the delivered digital goods. Merchant credentials receive the link when set; checkout session and invoice access credentials don't receive it after the covered lines are fully refunded.
 */
class DigitalFulfillmentDetails extends \Flint\FlintObject
{
    protected const FIELDS = ['delivered_at', 'delivery_url'];
}
