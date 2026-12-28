<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\GiftCardNotificationDeliveryAttempt> $attempts Recent delivery attempts for the notification.
 * @property-read list<\Flint\Model\GiftCardNotificationDeliveryEvent> $events Recent delivery events for the notification.
 * @property-read bool $has_more_attempts Whether the notification has more attempts than `attempts` lists.
 * @property-read bool $has_more_events Whether the notification has more events than `events` lists.
 */
class GiftCardNotificationDelivery extends \Flint\FlintObject
{
    protected const FIELDS = ['attempts', 'events', 'has_more_attempts', 'has_more_events'];
    protected const TYPES = [
        'attempts' => [\Flint\Model\GiftCardNotificationDeliveryAttempt::class],
        'events' => [\Flint\Model\GiftCardNotificationDeliveryEvent::class],
    ] + parent::TYPES;
}
