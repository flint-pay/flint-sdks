<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $attested_at When Flint recorded the seller's agreement.
 * @property-read string $disclosure_version Opaque version of the disclosure the seller agreed to.
 */
class TaxConnectionSellerAttestation extends \Flint\FlintObject
{
    protected const FIELDS = ['attested_at', 'disclosure_version'];

    /** @return array{attested_at: string, disclosure_version: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
