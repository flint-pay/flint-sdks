<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $handle Handle of the reason.
 * @property-read bool $is_note_required Whether a line that uses this reason needs a `buyer_note`.
 * @property-read string $name Name of the reason.
 * @property-read string $return_reason_id ID of the reason.
 */
class ReturnReasonSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['handle', 'is_note_required', 'name', 'return_reason_id'];

    /** @return array{handle: string, is_note_required: bool, name: string, return_reason_id: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
