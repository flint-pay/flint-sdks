<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'method_unavailable'|'destination_not_served'|'rate_unavailable'|'other'|string $reason Why the expired delivery hold paused the subscription.
 */
class SubscriptionPausedDeliveryHold extends \Flint\FlintObject
{
    protected const FIELDS = ['reason'];
}
