<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $comment What the requester wrote. Only merchant credentials read it; buyers never receive it. Omitted when none was given, and cleared when the customer is deleted.
 * @property-read 'too_expensive'|'missing_features'|'switched_service'|'unused'|'customer_service'|'too_complex'|'low_quality'|'other'|string|null $reason_code The reason the requester chose. Omitted when none was given.
 * @property-read string $requested_at When the cancellation was requested.
 * @property-read 'buyer'|'merchant'|'integration'|string $requested_by Who asked to cancel: buyer, merchant, or integration. Merchant credentials can set the attribution with initiated_by; customer sessions always record buyer.
 */
class SubscriptionCancellationDetails extends \Flint\FlintObject
{
    protected const FIELDS = ['comment', 'reason_code', 'requested_at', 'requested_by'];
}
