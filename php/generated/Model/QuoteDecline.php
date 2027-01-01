<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $declined_at RFC3339 timestamp.
 * @property-read string|null $message Message supplied with the response.
 * @property-read 'buyer'|'merchant'|string $source Who recorded the response.
 */
class QuoteDecline extends \Flint\FlintObject
{
    protected const FIELDS = ['declined_at', 'message', 'source'];
}
