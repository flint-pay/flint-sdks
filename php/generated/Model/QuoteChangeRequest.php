<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $message Message supplied with the response.
 * @property-read string $requested_at RFC3339 timestamp.
 * @property-read 'buyer'|'merchant'|string $source Who recorded the response.
 */
class QuoteChangeRequest extends \Flint\FlintObject
{
    protected const FIELDS = ['message', 'requested_at', 'source'];
}
