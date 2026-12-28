<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $ends_at When the hold runs out: 14 days or one billing interval after the billing date, whichever is sooner. A hold that runs out pauses the subscription with `pause_reason: delivery_action_required`.
 * @property-read 'buyer'|'merchant'|string $fixable_by Who can clear the hold. `method_unavailable` holds are `buyer` unless your `customer_account.buyer_capabilities.can_update_delivery` is false.
 * @property-read 'method_unavailable'|'destination_not_served'|'rate_unavailable'|string $reason Why the subscription's delivery needs attention.
 * @property-read string $started_at When Flint held the renewal.
 */
class SubscriptionDeliveryHold extends \Flint\FlintObject
{
    protected const FIELDS = ['ends_at', 'fixable_by', 'reason', 'started_at'];
}
