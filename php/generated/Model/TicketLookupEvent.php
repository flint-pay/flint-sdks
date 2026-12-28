<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $event_at When the event starts. Omitted when no date is set.
 * @property-read string $name The event name.
 * @property-read string|null $timezone IANA time zone of the event. Omitted when no time zone is set.
 */
class TicketLookupEvent extends \Flint\FlintObject
{
    protected const FIELDS = ['event_at', 'name', 'timezone'];
}
