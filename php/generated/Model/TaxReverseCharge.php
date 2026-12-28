<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\CustomerTaxID|null $customer_tax_id The customer's tax ID the reverse charge relied on. Frozen once the order is paid; recalculating tax before payment reads the customer's current tax IDs again. `null` when external tax sent a reverse charge and the customer has no tax ID for that country.
 */
class TaxReverseCharge extends \Flint\FlintObject
{
    protected const FIELDS = ['customer_tax_id'];
    protected const TYPES = [
        'customer_tax_id' => \Flint\Model\CustomerTaxID::class,
    ] + parent::TYPES;
}
