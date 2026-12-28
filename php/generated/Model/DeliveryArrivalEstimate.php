<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $earliest_date Calendar date in the option timezone. Do not parse it as a UTC timestamp.
 * @property-read string $latest_date Calendar date in the option timezone. Do not parse it as a UTC timestamp.
 * @property-read string $timezone Uses an IANA time zone name.
 */
class DeliveryArrivalEstimate extends \Flint\FlintObject
{
    protected const FIELDS = ['earliest_date', 'latest_date', 'timezone'];

    /** @return array{earliest_date: string, latest_date: string, timezone: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
