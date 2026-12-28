<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'pending'|'available'|'unsupported'|string $status Whether a bank trace ID is available. Unmapped trace states are returned as unsupported.
 * @property-read string|null $value The bank's trace number for the deposit, when Flint has it.
 */
class PayoutTraceID extends \Flint\FlintObject
{
    protected const FIELDS = ['status', 'value'];
}
