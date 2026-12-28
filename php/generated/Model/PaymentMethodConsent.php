<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $accepted_at When the buyer accepted the wording, recorded when the payment attempt began or the buyer submitted the card setup.
 * @property-read string $text The wording the buyer agreed to when saving the card.
 */
class PaymentMethodConsent extends \Flint\FlintObject
{
    protected const FIELDS = ['accepted_at', 'text'];

    /** @return array{accepted_at: string, text: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
