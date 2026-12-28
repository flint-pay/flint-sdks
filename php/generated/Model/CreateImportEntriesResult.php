<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Import $import The import after adding the batch.
 * @property-read list<\Flint\Model\ImportEntry> $import_entries The entries added by this request in submission order.
 */
class CreateImportEntriesResult extends \Flint\FlintObject
{
    protected const FIELDS = ['import', 'import_entries'];
    protected const TYPES = [
        'import' => \Flint\Model\Import::class,
        'import_entries' => [\Flint\Model\ImportEntry::class],
    ] + parent::TYPES;
}
