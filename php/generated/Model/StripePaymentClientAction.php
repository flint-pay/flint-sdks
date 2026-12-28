<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $account_id Stripe connected account ID to pass as stripeAccount when initializing Stripe.js. Null when the payment has splits: initialize Stripe.js with publishable_key alone and omit stripeAccount. The Terminal SDK ignores this field.
 * @property-read \Flint\Model\StripePaymentIntentClientAction|null $payment_intent PaymentIntent authority for an order payment authentication action.
 * @property-read string $publishable_key Stripe publishable key for the active Flint payment mode; use this with account_id when loading Stripe.js. The Terminal SDK ignores this field.
 * @property-read \Flint\Model\StripeSetupIntentClientAction|null $setup_intent SetupIntent authority for a saved-payment-method authentication action.
 * @property-read \Flint\Model\StripeTerminalPaymentIntentClientAction|null $terminal_payment_intent Card-present PaymentIntent authority for the Stripe Terminal SDK on a connected Tap to Pay reader.
 */
class StripePaymentClientAction extends \Flint\FlintObject
{
    protected const FIELDS = ['account_id', 'payment_intent', 'publishable_key', 'setup_intent', 'terminal_payment_intent'];
    protected const TYPES = [
        'payment_intent' => \Flint\Model\StripePaymentIntentClientAction::class,
        'setup_intent' => \Flint\Model\StripeSetupIntentClientAction::class,
        'terminal_payment_intent' => \Flint\Model\StripeTerminalPaymentIntentClientAction::class,
    ] + parent::TYPES;
}
