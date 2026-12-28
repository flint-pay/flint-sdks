<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $secret One-time signing secret. Present on create when hmac is enabled, on PATCH when hmac is first enabled, and on rotation; omitted on an idempotent replay after the secret retention period.
 */
class WebhookEndpointWithSecret extends \Flint\Model\WebhookEndpoint
{
    protected const FIELDS = ['secret'];
}
