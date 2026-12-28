<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'callback'|string|null $components_source Where external tax comes from. Only `callback` is accepted: Flint asks the tax calculation callback selected in `tax.calculation_callback_id`. Required with mode `external`; not allowed with `automatic`.
 * @property-read 'automatic'|'external'|string $mode How the subscription's orders calculate tax.
 */
class SubscriptionTaxCalculation extends \Flint\FlintObject
{
    protected const FIELDS = ['components_source', 'mode'];
}
