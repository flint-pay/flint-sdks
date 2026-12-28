<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $account_id Stripe connected account ID to pass as stripeAccount when initializing Stripe.js.
 * @property-read string|null $publishable_key Stripe publishable key for the active Flint payment mode; use this with account_id when loading Stripe.js.
 * @property-read \Flint\Model\StripeClientAuthority|null $setup_intent One-time authority for the Stripe SetupIntent: its client secret and the Stripe.js call to make with it.
 */
class StripeClientSetupStripe extends \Flint\FlintObject
{
    protected const FIELDS = ['account_id', 'publishable_key', 'setup_intent'];
    protected const TYPES = [
        'setup_intent' => \Flint\Model\StripeClientAuthority::class,
    ] + parent::TYPES;
}
