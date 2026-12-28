<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\TaxComponentInput> $components The tax for this line item or charge, one component per jurisdiction and tax type. Each is a `percentage` tax.
 * @property-read 'additive'|'inclusive'|string $price_mode Whether the price this tax applies to already includes the tax.
 */
class TaxCalculationInput extends \Flint\FlintObject
{
    protected const FIELDS = ['components', 'price_mode'];
    protected const TYPES = [
        'components' => [\Flint\Model\TaxComponentInput::class],
    ] + parent::TYPES;
}
