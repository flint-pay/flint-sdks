<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\DemoSessionAPIKey $api_key The test API key for the session's sandbox. It expires when the session does.
 * @property-read string $demo_session_id Unique identifier for this demo session, prefixed `demo_`.
 * @property-read string $expires_at RFC3339 timestamp.
 * @property-read string $sandbox_id ID of the sandbox this resource belongs to.
 */
class DemoSession extends \Flint\FlintObject
{
    protected const FIELDS = ['api_key', 'demo_session_id', 'expires_at', 'sandbox_id'];
    protected const TYPES = [
        'api_key' => \Flint\Model\DemoSessionAPIKey::class,
    ] + parent::TYPES;
}
