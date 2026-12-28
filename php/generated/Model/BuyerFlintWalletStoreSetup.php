<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\StripeClientSetup $client_setup Stripe.js setup authority for saving this card at the store. Follow its stripe_js_call to finish the setup.
 * @property-read string $payment_method_id ID of the store's card copy this setup creates. The copy can be used for payments once `status` is `active`.
 * @property-read 'pending'|'active'|'failed'|'expired'|string $status Whether the store's copy of the card is ready to use.
 * @property-read string $store_setup_id Unique identifier for this flint wallet store setup, prefixed `fwss_`.
 */
class BuyerFlintWalletStoreSetup extends \Flint\FlintObject
{
    protected const FIELDS = ['client_setup', 'payment_method_id', 'status', 'store_setup_id'];
    protected const TYPES = [
        'client_setup' => \Flint\Model\StripeClientSetup::class,
    ] + parent::TYPES;
}
