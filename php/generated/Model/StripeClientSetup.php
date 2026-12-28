<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\StripeClientSetupStripe|null $stripe Stripe.js initialization context and the SetupIntent authority for saving the payment method.
 */
class StripeClientSetup extends \Flint\FlintObject
{
    protected const FIELDS = ['stripe'];
    protected const TYPES = [
        'stripe' => \Flint\Model\StripeClientSetupStripe::class,
    ] + parent::TYPES;
}
