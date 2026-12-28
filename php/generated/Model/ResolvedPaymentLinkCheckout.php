<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\BuyerOrder|null $checkout_order The buyer order included when a payment link creates a new hosted checkout with include_checkout=true.
 */
class ResolvedPaymentLinkCheckout extends \Flint\Model\BuyerCheckoutSessionWithSecret
{
    protected const FIELDS = ['checkout_order'];
    protected const TYPES = [
        'checkout_order' => \Flint\Model\BuyerOrder::class,
    ] + parent::TYPES;
}
