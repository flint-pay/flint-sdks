<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool|null $enabled Whether buyers may skip a renewal. Merchant credentials may always skip an eligible cycle.
 * @property-read int|null $max_consecutive_skips Maximum consecutive cycles a buyer may skip. Omit it for no limit. The count resets after a paid renewal.
 */
class BuyerSkipCapability extends \Flint\FlintObject
{
    protected const FIELDS = ['enabled', 'max_consecutive_skips'];
}
