<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $expires_at Expiry of the embedded account session client secret in UTC. Connect.js calls fetchClientSecret to obtain a new secret when needed.
 * @property-read \Flint\Model\MerchantAccountSessionStripe $stripe Stripe Connect initialization credentials and authorized component collection options. Connect initializes from the account session client secret and does not take a connected account ID.
 */
class MerchantAccountSessionClientSession extends \Flint\FlintObject
{
    protected const FIELDS = ['expires_at', 'stripe'];
    protected const TYPES = [
        'stripe' => \Flint\Model\MerchantAccountSessionStripe::class,
    ] + parent::TYPES;
}
