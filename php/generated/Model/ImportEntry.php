<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\ImportEntryError|null $error The error that prevented this entry from succeeding.
 * @property-read string $import_entry_id Unique identifier for this import entry, prefixed `impe_`.
 * @property-read string $import_id The import this entry belongs to.
 * @property-read string $key The source key for this entry.
 * @property-read 'created'|'existing'|string|null $outcome Whether this entry created or matched a record. Present on a successful entry.
 * @property-read int $position The zero-based submission order within the import.
 * @property-read string|null $processed_at RFC3339 timestamp.
 * @property-read \Flint\Model\ImportEntryRemoval|null $removal The record removal result. Null when Flint has yet to check the entry.
 * @property-read \Flint\Model\ImportEntryResource|null $resource The record this entry created or matched. Can also be present when a product was created but its opening stock failed.
 * @property-read string|null $source_reference The supplied reference to the source row. Null when the caller omitted the reference.
 * @property-read 'pending'|'succeeded'|'failed'|'canceled'|string $status The current state of the entry.
 * @property-read list<\Flint\Model\ImportImageWarning>|null $warnings Images Flint omitted while importing a product.
 */
class ImportEntry extends \Flint\FlintObject
{
    protected const FIELDS = ['error', 'import_entry_id', 'import_id', 'key', 'outcome', 'position', 'processed_at', 'removal', 'resource', 'source_reference', 'status', 'warnings'];
    protected const TYPES = [
        'error' => \Flint\Model\ImportEntryError::class,
        'removal' => \Flint\Model\ImportEntryRemoval::class,
        'resource' => \Flint\Model\ImportEntryResource::class,
        'warnings' => [\Flint\Model\ImportImageWarning::class],
    ] + parent::TYPES;
}
