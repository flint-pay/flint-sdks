<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<string>|null $allowed_values Values the input must be one of.
 * @property-read string|null $earliest_at Earliest time the input can name.
 * @property-read string|null $format Format the input must follow.
 * @property-read string|null $latest_at Latest time the input can name.
 * @property-read int|null $maximum_length Most characters the input can have.
 * @property-read int|null $minimum_length Fewest characters the input can have.
 * @property-read list<\Flint\Model\DeliveryWindowResource>|null $offered_windows Delivery windows the buyer can choose from.
 * @property-read list<string>|null $supported_countries Sorted ISO 3166-1 alpha-2 countries the delivery methods can serve, derived from eligibility and rate-table conditions. Only methods that need this address contribute countries. Alternative methods are unioned within each choice group; intersect across groups and intersect with order.tax.supported_countries when the order includes it. A listed country may still require state, postal code, or other eligibility input. Excludes CU, IR, KP, and SY; sanctioned regions within UA and RU are excluded when address data identifies them.
 * @property-read 'string'|'address_field'|'email'|'phone'|'time_window'|'coordinate'|'caller_supplied_rate'|string $type Kind of input the requirement asks for.
 */
class DeliveryInputConstraint extends \Flint\FlintObject
{
    protected const FIELDS = ['allowed_values', 'earliest_at', 'format', 'latest_at', 'maximum_length', 'minimum_length', 'offered_windows', 'supported_countries', 'type'];
    protected const TYPES = [
        'offered_windows' => [\Flint\Model\DeliveryWindowResource::class],
    ] + parent::TYPES;
}
