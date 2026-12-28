<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\ImportEntryError|null $error The rule or error that kept this record. Present for in_use and failed.
 * @property-read 'has_orders'|'has_payment_profile'|'in_use'|'failed'|string|null $reason Why the record stayed. Present when the status is kept.
 * @property-read 'removed'|'kept'|string $status Whether Flint removed or kept the record.
 */
class ImportEntryRemoval extends \Flint\FlintObject
{
    protected const FIELDS = ['error', 'reason', 'status'];
    protected const TYPES = [
        'error' => \Flint\Model\ImportEntryError::class,
    ] + parent::TYPES;
}
