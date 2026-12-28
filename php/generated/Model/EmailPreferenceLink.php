<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $customer_id Flint customer ID when the email belongs to an active customer in this merchant environment. `null` when the email belongs to a guest.
 * @property-read string $email The email address the preference applies to.
 * @property-read 'shipping_updates'|'checkout_reminders'|string $email_preference The kind of email the preference controls.
 * @property-read bool $enabled Whether Flint sends this kind of email to the address.
 */
class EmailPreferenceLink extends \Flint\FlintObject
{
    protected const FIELDS = ['customer_id', 'email', 'email_preference', 'enabled'];
}
