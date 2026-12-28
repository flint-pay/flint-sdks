<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $email Email address the gift card is delivered to.
 * @property-read string|null $message Personal message included with the gift card.
 * @property-read string|null $name Name of the person receiving the gift card.
 * @property-read string|null $send_at Optional send time between now and 90 days from now. Omission requests immediate recipient notification after funding.
 * @property-read string|null $sender_name Name to show as the sender in the gift card email, when provided.
 */
class GiftCardPurchaseRecipient extends \Flint\FlintObject
{
    protected const FIELDS = ['email', 'message', 'name', 'send_at', 'sender_name'];
}
