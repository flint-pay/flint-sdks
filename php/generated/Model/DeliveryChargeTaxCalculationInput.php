<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\TaxComponentInput> $components The tax copied onto each delivery charge, one percentage component per jurisdiction and tax type.
 * @property-read 'external'|string|null $mode Optional. If you send it, it must be `external`, because delivery charge templates apply only to orders that use external tax.
 * @property-read 'additive'|'inclusive'|string $price_mode Whether the delivery charge already includes the tax.
 */
class DeliveryChargeTaxCalculationInput extends \Flint\FlintObject
{
    protected const FIELDS = ['components', 'mode', 'price_mode'];
    protected const TYPES = [
        'components' => [\Flint\Model\TaxComponentInput::class],
    ] + parent::TYPES;
}
