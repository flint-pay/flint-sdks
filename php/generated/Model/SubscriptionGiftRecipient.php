<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $email The recipient's email address. Flint sends the recipient's gift and final notices here, and shipment notices when delivery.recipient has no email.
 * @property-read string|null $message A note from the purchaser, shown in the recipient's gift notice. Up to 200 characters. Null when there is no note.
 * @property-read string|null $name The recipient's name, shown in their gift emails. Null when no name was given.
 * @property-read string|null $sender_name Name to show as the sender in gift emails, when provided.
 */
class SubscriptionGiftRecipient extends \Flint\FlintObject
{
    protected const FIELDS = ['email', 'message', 'name', 'sender_name'];
}
