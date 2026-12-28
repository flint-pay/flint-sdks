<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $location Where the event takes place.
 * @property-read string $name Event name when the order was placed.
 * @property-read string|null $starts_at When the event starts. RFC 3339 timestamp.
 * @property-read list<string> $ticket_numbers Ticket numbers issued for this order. Empty while ticket_status is pending.
 * @property-read 'pending'|'issued'|'voided'|string $ticket_status Whether the order's tickets are issued.
 * @property-read string|null $timezone IANA time zone Flint shows the event in.
 */
class TicketedEvent extends \Flint\FlintObject
{
    protected const FIELDS = ['location', 'name', 'starts_at', 'ticket_numbers', 'ticket_status', 'timezone'];
}
