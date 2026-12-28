<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $secret_key One-time secret returned only when the API key is created. Returned only to the credential that created it, and omitted when another credential replays the request.
 */
class APIKeyWithSecret extends \Flint\Model\APIKey
{
    protected const FIELDS = ['secret_key'];
}
