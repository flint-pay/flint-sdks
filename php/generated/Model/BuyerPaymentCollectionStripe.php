<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $account_id Stripe connected account ID to pass as stripeAccount when initializing Stripe.js. Null when the payment has splits. When null, omit stripeAccount when initializing Stripe.js.
 * @property-read \Flint\Model\BuyerPaymentCollectionStripeElements|null $elements Stripe Elements configuration for the available payment methods and amounts.
 * @property-read string|null $on_behalf_of Stripe account ID of the collecting merchant. Present when this payment uses Stripe on_behalf_of, currently payments with splits. Pass it as onBehalfOf when creating Stripe Elements.
 * @property-read string|null $publishable_key Publishable Stripe key for initializing the payment client.
 * @property-read string|null $return_url URL the buyer returns to after a redirect payment step.
 */
class BuyerPaymentCollectionStripe extends \Flint\FlintObject
{
    protected const FIELDS = ['account_id', 'elements', 'on_behalf_of', 'publishable_key', 'return_url'];
    protected const TYPES = [
        'elements' => \Flint\Model\BuyerPaymentCollectionStripeElements::class,
    ] + parent::TYPES;
}
