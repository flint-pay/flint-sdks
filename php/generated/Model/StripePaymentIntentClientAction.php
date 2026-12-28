<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $client_secret PaymentIntent client secret to pass to Stripe.js handleNextAction.
 * @property-read 'handle_next_action'|string $stripe_js_call Stripe.js operation to perform. Today this is handle_next_action.
 */
class StripePaymentIntentClientAction extends \Flint\FlintObject
{
    protected const FIELDS = ['client_secret', 'stripe_js_call'];
}
