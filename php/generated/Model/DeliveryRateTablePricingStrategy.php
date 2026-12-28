<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\DeliveryPricingRate> $rates One to 100 rates. Flint checks them from the highest priority to the lowest and uses the first match.
 * @property-read 'unavailable'|string $unmatched_behavior What happens when no rate matches.
 */
class DeliveryRateTablePricingStrategy extends \Flint\FlintObject
{
    protected const FIELDS = ['rates', 'unmatched_behavior'];
    protected const TYPES = [
        'rates' => [\Flint\Model\DeliveryPricingRate::class],
    ] + parent::TYPES;
}
