<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\TaxComponentInput>|null $components Components the seller supplied or the bundle contains, as defined by the enclosing object.
 * @property-read 'provided'|'callback'|string|null $components_source Where seller-supplied tax components come from.
 * @property-read 'automatic'|'external'|string|null $mode How payment is collected or tax is calculated, as defined by the enclosing object.
 * @property-read 'additive'|'inclusive'|string|null $price_mode Whether prices include tax or tax is added to them.
 */
class QuoteTaxCalculation extends \Flint\FlintObject
{
    protected const FIELDS = ['components', 'components_source', 'mode', 'price_mode'];
    protected const TYPES = [
        'components' => [\Flint\Model\TaxComponentInput::class],
    ] + parent::TYPES;
}
