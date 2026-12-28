<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $count Number of subscriptions that failed for this reason.
 * @property-read 'method_not_offered'|'destination_not_served'|'rate_unavailable'|'method_unavailable'|'no_longer_applicable'|'not_movable'|string $reason Why these subscriptions could not be moved.
 */
class SubscriptionDeliveryMigrationFailureReasonCount extends \Flint\FlintObject
{
    protected const FIELDS = ['count', 'reason'];
}
