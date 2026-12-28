<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $text Text to show the seller verbatim.
 */
class TaxDisclosureStatement extends \Flint\FlintObject
{
    protected const FIELDS = ['text'];

    /** @return array{text: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
