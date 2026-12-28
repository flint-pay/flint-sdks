<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\CheckoutTaxCalculation|null $calculation The calculation the session's order uses, as set when the session was created. Omitted when the session followed `tax.default_calculation` from your settings; read `tax` on the order for what it uses.
 * @property-read bool|null $enabled Whether the session collects tax, as set when it was created.
 * @property-read \Flint\Model\Address|null $location_fixed_by_merchant The tax location your order already held when this session was created over it. Hosted checkout shows it and does not ask the buyer for another. Omitted when the buyer may give or change the location.
 */
class CheckoutSessionTax extends \Flint\FlintObject
{
    protected const FIELDS = ['calculation', 'enabled', 'location_fixed_by_merchant'];
    protected const TYPES = [
        'calculation' => \Flint\Model\CheckoutTaxCalculation::class,
        'location_fixed_by_merchant' => \Flint\Model\Address::class,
    ] + parent::TYPES;
}
