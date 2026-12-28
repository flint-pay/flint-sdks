<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\StripeClientSetup|null $client_setup Stripe.js collection configuration or an issuer authentication action.
 * @property-read string|null $setup_consent_text Wording to show the buyer before they submit this card setup. Present when Flint supplies the wording. After the card becomes active, consent records the wording and when the buyer submitted it.
 */
class BuyerPaymentMethodWithSetup extends \Flint\Model\BuyerPaymentMethod
{
    protected const FIELDS = ['client_setup', 'setup_consent_text'];
    protected const TYPES = [
        'client_setup' => \Flint\Model\StripeClientSetup::class,
    ] + parent::TYPES;
}
