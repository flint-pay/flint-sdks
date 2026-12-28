<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\TicketLookupEvent|null $event Event details available to Dashboard check-in staff for a verified code.
 */
class TicketLookup extends \Flint\Model\Ticket
{
    protected const FIELDS = ['event'];
    protected const TYPES = [
        'event' => \Flint\Model\TicketLookupEvent::class,
    ] + parent::TYPES;
}
