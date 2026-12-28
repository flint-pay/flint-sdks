<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $client_secret Short-lived account session client secret to return from fetchClientSecret. Return it only to an authenticated human authorized to manage this merchant.
 * @property-read 'load_connect_and_initialize'|string $stripe_js_call Browser initialization operation to perform. load_connect_and_initialize means call loadConnectAndInitialize with publishableKey and fetchClientSecret.
 */
class MerchantAccountSessionStripeAccountSession extends \Flint\FlintObject
{
    protected const FIELDS = ['client_secret', 'stripe_js_call'];
}
