<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $legal_name The merchant's legal name, printed on invoices and credit notes. `null` when no legal name is set.
 * @property-read \Flint\Model\Address|null $registered_address The merchant's registered business address, printed on invoices and credit notes. `null` when no address is set.
 * @property-read list<\Flint\Model\DocumentTaxID> $tax_ids Tax IDs printed on invoices and credit notes, in display order. Empty when none are set.
 */
class TaxIdentity extends \Flint\FlintObject
{
    protected const FIELDS = ['legal_name', 'registered_address', 'tax_ids'];
    protected const TYPES = [
        'registered_address' => \Flint\Model\Address::class,
        'tax_ids' => [\Flint\Model\DocumentTaxID::class],
    ] + parent::TYPES;
}
