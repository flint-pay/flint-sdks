<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $email_confirmation_required True from the moment status is pending when an emailed code is what finishes the save: the buyer gave no number, or the number alone can't save the card. An emailed code alone saves the card by email. If the buyer already confirmed the number by text, the emailed code saves the card with that number.
 * @property-read string|null $expires_at When a pending save stops waiting: 24 hours after the payment succeeded or was approved. `null` when the save is no longer pending.
 * @property-read string|null $phone_last_digits Last two digits of the number the buyer gave, which a code is texted to. Set while status is pending and the buyer gave a number.
 * @property-read 'sms'|'email'|string|null $saved_with How the buyer confirmed the card: with a code texted to their phone or emailed to them.
 * @property-read 'pending'|'saved'|'expired'|string $status Whether the card is saved. Until `saved`, the card can't be used.
 */
class CheckoutPaymentMethodSave extends \Flint\FlintObject
{
    protected const FIELDS = ['email_confirmation_required', 'expires_at', 'phone_last_digits', 'saved_with', 'status'];
}
