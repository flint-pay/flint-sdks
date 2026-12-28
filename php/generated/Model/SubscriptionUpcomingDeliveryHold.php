<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $detected_at RFC3339 timestamp.
 * @property-read 'buyer'|'merchant'|string $fixable_by Who can clear the problem. `method_unavailable` problems are `buyer` when buyers can update delivery and another offered method can serve the subscription. They are `merchant` when your `customer_account.buyer_capabilities.can_update_delivery` is false, or when the method was revoked and no other offered method can serve the subscription.
 * @property-read 'method_unavailable'|'destination_not_served'|'rate_unavailable'|string $reason Why the subscription's delivery needs attention.
 * @property-read string $renewal_at Time of the next renewal affected by this delivery issue.
 */
class SubscriptionUpcomingDeliveryHold extends \Flint\FlintObject
{
    protected const FIELDS = ['detected_at', 'fixable_by', 'reason', 'renewal_at'];
}
