<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $client_secret Single-use account session secret for fetchClientSecret. Create another response session when a fresh secret is needed.
 * @property-read 'load_connect_and_initialize'|string $stripe_js_call Call loadConnectAndInitialize with publishableKey and fetchClientSecret.
 */
class DisputeResponseSessionStripeAccountSession extends \Flint\FlintObject
{
    protected const FIELDS = ['client_secret', 'stripe_js_call'];
}
