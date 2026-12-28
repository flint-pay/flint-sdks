<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $client_secret Card-present PaymentIntent client secret to pass to the Terminal SDK's retrievePaymentIntent, then collect and confirm on the connected Tap to Pay reader.
 * @property-read 'collect_and_confirm_payment_intent'|string $stripe_terminal_sdk_call Stripe Terminal SDK operation to perform. collect_and_confirm_payment_intent retrieves, collects, and confirms the payment.
 */
class StripeTerminalPaymentIntentClientAction extends \Flint\FlintObject
{
    protected const FIELDS = ['client_secret', 'stripe_terminal_sdk_call'];
}
