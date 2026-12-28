<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'all'|'digital'|string $category_scope all covers supported line and charge categories; digital covers digital_goods, software and saas. Canada, EU member states, GB, AU and NZ use digital, so they do not cover services, professional_services or taxable charges.
 * @property-read string $country ISO 3166-1 alpha-2 destination country.
 */
class TaxCountryCoverage extends \Flint\FlintObject
{
    protected const FIELDS = ['category_scope', 'country'];
}
