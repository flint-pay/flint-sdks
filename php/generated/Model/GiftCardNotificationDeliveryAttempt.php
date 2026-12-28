<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $attempt_number Which attempt this is for the notification, starting at 1.
 * @property-read string|null $completed_at RFC3339 timestamp.
 * @property-read string $delivery_attempt_id ID of this delivery attempt.
 * @property-read string $started_at RFC3339 timestamp.
 * @property-read 'pending'|'sent'|'failed'|'unconfirmed'|string $status Where this delivery attempt stands.
 */
class GiftCardNotificationDeliveryAttempt extends \Flint\FlintObject
{
    protected const FIELDS = ['attempt_number', 'completed_at', 'delivery_attempt_id', 'started_at', 'status'];
}
