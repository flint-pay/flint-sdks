<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\MerchantAccountSessionStripeAccountSession $account_session Account session authority for initializing Stripe Connect in the browser.
 * @property-read list<\Flint\Model\MerchantAccountSessionStripeComponent> $components Authorized Stripe component names and collection options to apply when mounting each component.
 * @property-read string $publishable_key Stripe publishable key to pass as publishableKey to loadConnectAndInitialize.
 */
class MerchantAccountSessionStripe extends \Flint\FlintObject
{
    protected const FIELDS = ['account_session', 'components', 'publishable_key'];
    protected const TYPES = [
        'account_session' => \Flint\Model\MerchantAccountSessionStripeAccountSession::class,
        'components' => [\Flint\Model\MerchantAccountSessionStripeComponent::class],
    ] + parent::TYPES;
}
