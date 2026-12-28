<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'callback'|string|null $components_source Where external tax comes from. Only `callback` is accepted, because Flint creates the order and nobody can send its components: Flint asks the tax calculation callback selected in `tax.calculation_callback_id`. Required with mode `external`; not allowed with `automatic`.
 * @property-read 'automatic'|'external'|string $mode `automatic` calculates tax through your tax connection. `external` takes the tax your tax calculation callback returns, and requires `components_source: callback`.
 */
class CheckoutTaxCalculation extends \Flint\FlintObject
{
    protected const FIELDS = ['components_source', 'mode'];
}
