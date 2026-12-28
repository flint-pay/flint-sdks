<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'provided'|'callback'|string|null $components_source Where an external order's components come from: `provided` (the default) when you send them, or `callback` when Flint asks the selected tax calculation callback. Present only with mode `external`.
 * @property-read 'automatic'|'external'|string $mode `automatic` calculates tax through the tax connection. `external` uses tax components from `components_source`.
 */
class TaxDefaultCalculation extends \Flint\FlintObject
{
    protected const FIELDS = ['components_source', 'mode'];
}
