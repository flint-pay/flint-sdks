<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\StripePaymentClientAction $stripe Stripe.js initialization and a Stripe client secret returned by Flint's API for client_action_type stripe. Use the client secret only with handleNextAction; it can also confirm the underlying payment with another card.
 * @property-read 'stripe'|string $type Selects how to complete the step. The url type opens the authentication page; the stripe type returns a Stripe client secret for Stripe.js handleNextAction.
 */
class PaymentClientActionStripe extends \Flint\FlintObject
{
    protected const FIELDS = ['stripe', 'type'];
    protected const TYPES = [
        'stripe' => \Flint\Model\StripePaymentClientAction::class,
    ] + parent::TYPES;
}
