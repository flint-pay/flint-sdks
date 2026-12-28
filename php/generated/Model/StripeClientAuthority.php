<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $client_secret Stripe client secret for the named PaymentIntent or SetupIntent.
 * @property-read 'confirm_payment'|'confirm_setup'|'handle_next_action'|string $stripe_js_call Stripe.js operation to perform now. Use handle_next_action to complete issuer authentication after Flint confirms the card setup.
 */
class StripeClientAuthority extends \Flint\FlintObject
{
    protected const FIELDS = ['client_secret', 'stripe_js_call'];
}
