<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\TaxDisclosureStatement> $statements Statements in display order. The seller must agree to every statement.
 * @property-read string $version Opaque version of the exact rendered statements. Do not parse it.
 */
class TaxConnectionDisclosure extends \Flint\FlintObject
{
    protected const FIELDS = ['statements', 'version'];
    protected const TYPES = [
        'statements' => [\Flint\Model\TaxDisclosureStatement::class],
    ] + parent::TYPES;
}
