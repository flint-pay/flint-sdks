<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $delivery_attempt_id ID of the delivery attempt the event belongs to.
 * @property-read string $occurred_at RFC3339 timestamp.
 * @property-read string $received_at RFC3339 timestamp.
 * @property-read 'accepted'|'delivered'|'bounced'|'dropped'|string $type accepted means Flint's email service accepted the message for delivery; delivered means it reached the recipient's mail server; bounced means delivery failed; dropped means the message was not sent.
 */
class GiftCardNotificationDeliveryEvent extends \Flint\FlintObject
{
    protected const FIELDS = ['delivery_attempt_id', 'occurred_at', 'received_at', 'type'];
}
