<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $expires_at Time the browser session expires.
 * @property-read \Flint\Model\DisputeResponseSessionStripe $stripe What the browser needs to load Stripe's embedded dispute component.
 */
class DisputeResponseSessionClientSession extends \Flint\FlintObject
{
    protected const FIELDS = ['expires_at', 'stripe'];
    protected const TYPES = [
        'stripe' => \Flint\Model\DisputeResponseSessionStripe::class,
    ] + parent::TYPES;
}
