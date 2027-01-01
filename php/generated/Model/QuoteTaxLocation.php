<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\FlintObject $address Address supplied for this tax calculation.
 * @property-read 'provided'|string|null $address_source How the tax address was supplied.
 * @property-read 'postal_code'|'tax_address'|'billing_address'|'shipping_address'|string|null $address_type Whether the seller sent a full address or a postal code.
 */
class QuoteTaxLocation extends \Flint\FlintObject
{
    protected const FIELDS = ['address', 'address_source', 'address_type'];
}
