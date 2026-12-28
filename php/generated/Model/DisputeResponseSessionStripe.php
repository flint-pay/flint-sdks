<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\DisputeResponseSessionStripeAccountSession $account_session The Stripe account session that lets the component load. Its `client_secret` is single use.
 * @property-read list<\Flint\Model\DisputeResponseSessionStripeComponent> $components The components to render. Always one entry.
 * @property-read string $publishable_key Stripe publishable key to pass to `loadConnectAndInitialize`.
 */
class DisputeResponseSessionStripe extends \Flint\FlintObject
{
    protected const FIELDS = ['account_session', 'components', 'publishable_key'];
    protected const TYPES = [
        'account_session' => \Flint\Model\DisputeResponseSessionStripeAccountSession::class,
        'components' => [\Flint\Model\DisputeResponseSessionStripeComponent::class],
    ] + parent::TYPES;
}
