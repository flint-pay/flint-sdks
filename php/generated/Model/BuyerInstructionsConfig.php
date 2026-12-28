<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $enabled Whether checkout collects buyer instructions.
 * @property-read string|null $label Checkout field label, without leading or trailing whitespace. Clients use a delivery-type default when omitted.
 * @property-read string|null $placeholder Checkout field placeholder, without leading or trailing whitespace. Clients use a delivery-type default when omitted.
 * @property-read bool $required Whether the buyer must enter instructions before selecting the option. Requires enabled=true.
 */
class BuyerInstructionsConfig extends \Flint\FlintObject
{
    protected const FIELDS = ['enabled', 'label', 'placeholder', 'required'];
}
