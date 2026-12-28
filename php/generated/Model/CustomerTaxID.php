<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $country Country of the tax ID, as entered on the customer. Greek VAT IDs may use EL.
 * @property-read string $identifier_type Type of the tax ID, as entered on the customer.
 * @property-read string|null $region Region of the tax ID. `null` when the tax ID has no region.
 * @property-read string $value The tax ID.
 */
class CustomerTaxID extends \Flint\FlintObject
{
    protected const FIELDS = ['country', 'identifier_type', 'region', 'value'];
}
