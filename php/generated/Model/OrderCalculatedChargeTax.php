<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\TaxCalculationInput|null $calculation The tax you supply for this charge. Used when the order's tax `mode` is `external`.
 * @property-read 'service_fee'|'shipping'|'delivery'|'handling'|'surcharge'|string|null $charge_tax_category Tax category of the charge, which decides its automatic tax: service_fee, shipping, delivery, handling, and surcharge are taxed at the general rate at the charge location, including the store for pickup. A taxable charge without a category fails with `INVALID_REQUEST` and a `NOT_ALLOWED` detail on the charge. Omitted, the charge takes delivery from delivery_fee, shipping from shipping_fee, service_fee from service_fee, and handling from handling_fee; other types take none. The default follows type and is not returned.
 * @property-read bool|null $taxable Whether the charge is subject to tax.
 */
class OrderCalculatedChargeTax extends \Flint\FlintObject
{
    protected const FIELDS = ['calculation', 'charge_tax_category', 'taxable'];
    protected const TYPES = [
        'calculation' => \Flint\Model\TaxCalculationInput::class,
    ] + parent::TYPES;
}
