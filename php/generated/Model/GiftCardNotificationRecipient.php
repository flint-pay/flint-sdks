<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $email Email address the notification is sent to. The local part before @ must be at most 64 octets (UTF-8 bytes).
 * @property-read string|null $message Message included in the notification.
 * @property-read string|null $name Name of the person the notification is addressed to. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * @property-read string|null $send_at Optional whole-second send time between now and 90 days from now.
 */
class GiftCardNotificationRecipient extends \Flint\FlintObject
{
    protected const FIELDS = ['email', 'message', 'name', 'send_at'];
}
