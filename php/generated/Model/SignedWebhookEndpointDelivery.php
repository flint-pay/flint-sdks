<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $body Exact UTF-8 JSON delivery bytes. Do not parse and reserialize before forwarding.
 * @property-read string $expires_at JWT expiry, 300 seconds after signing. Existing receiver clock skew rules apply.
 * @property-read array<string, string> $headers Application headers from the real sender, including Authorization and any configured HMAC signature. Never log these credentials.
 * @property-read string $webhook_endpoint_id The authorized sandbox endpoint and JWT audience.
 * @property-read string $webhook_event_id The event ID, also sent as webhook-id for receiver deduplication.
 */
class SignedWebhookEndpointDelivery extends \Flint\FlintObject
{
    protected const FIELDS = ['body', 'expires_at', 'headers', 'webhook_endpoint_id', 'webhook_event_id'];
    protected const TYPES = [
        'headers' => ['*' => null],
    ] + parent::TYPES;
}
