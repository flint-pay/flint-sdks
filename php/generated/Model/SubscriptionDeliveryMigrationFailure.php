<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $message Plain-language explanation of the failure.
 * @property-read 'method_not_offered'|'destination_not_served'|'rate_unavailable'|'method_unavailable'|'no_longer_applicable'|'not_movable'|string $reason Why the subscription could not be moved.
 * @property-read string $subscription_id ID of the subscription that could not be moved.
 */
class SubscriptionDeliveryMigrationFailure extends \Flint\FlintObject
{
    protected const FIELDS = ['message', 'reason', 'subscription_id'];
}
