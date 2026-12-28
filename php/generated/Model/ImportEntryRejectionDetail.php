<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'ENTRY_REJECTED' $code Identifies a row the caller rejected before importing it.
 * @property-read string $reason The caller's reason from rejection.reason.
 */
class ImportEntryRejectionDetail extends \Flint\FlintObject
{
    protected const FIELDS = ['code', 'reason'];
}
