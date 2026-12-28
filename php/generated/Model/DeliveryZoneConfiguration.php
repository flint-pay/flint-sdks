<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\DeliveryZoneConfiguration>|null $all Matches when every nested expression matches.
 * @property-read list<\Flint\Model\DeliveryZoneConfiguration>|null $any Matches when at least one nested expression matches.
 * @property-read \Flint\Model\DeliveryCountryCondition|null $country Matches when the address is in one of the listed countries.
 * @property-read \Flint\Model\DeliveryZoneConfiguration|null $not Matches when the nested expression does not match.
 * @property-read \Flint\Model\DeliveryPostalCodeCondition|null $postal_code Matches when the address postal code matches one of the listed codes.
 * @property-read \Flint\Model\DeliveryRadiusCondition|null $radius Matches when the address is within a set distance of an origin.
 * @property-read \Flint\Model\DeliveryStateCondition|null $state Matches when the address is in one of the listed states or provinces.
 */
class DeliveryZoneConfiguration extends \Flint\FlintObject
{
    protected const FIELDS = ['all', 'any', 'country', 'not', 'postal_code', 'radius', 'state'];
    protected const TYPES = [
        'all' => [\Flint\Model\DeliveryZoneConfiguration::class],
        'any' => [\Flint\Model\DeliveryZoneConfiguration::class],
        'country' => \Flint\Model\DeliveryCountryCondition::class,
        'not' => \Flint\Model\DeliveryZoneConfiguration::class,
        'postal_code' => \Flint\Model\DeliveryPostalCodeCondition::class,
        'radius' => \Flint\Model\DeliveryRadiusCondition::class,
        'state' => \Flint\Model\DeliveryStateCondition::class,
    ] + parent::TYPES;
}
