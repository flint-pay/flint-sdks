<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $location Where the event takes place.
 * @property-read string $name Event name when the order was placed.
 * @property-read string|null $starts_at When the event starts. RFC 3339 timestamp.
 * @property-read string|null $timezone IANA time zone Flint shows the event in.
 */
class BuyerTicketEvent extends \Flint\FlintObject
{
    protected const FIELDS = ['location', 'name', 'starts_at', 'timezone'];
}
