<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool|null $collect_attendee_names Whether resolving the link requires `attendee_names`, one name per ticket. Flint copies the names onto the tickets when the order is paid. Defaults to false.
 * @property-read string|null $event_at RFC3339 timestamp.
 * @property-read int|null $max_total_quantity Most tickets the event sells across all orders. `null` when the event has no ticket limit. On update, send null to remove the limit; a value below the tickets already sold or held by payments in progress fails with `LIMIT_EXCEEDED`. Whole-number quantity; fractional quantities are not supported.
 * @property-read bool|null $send_ticket_emails Whether Flint emails tickets to buyers after they pay.
 * @property-read string|null $ticket_prefix Prefix for ticket numbers, up to 5 characters. It cannot change after the event has issued tickets.
 * @property-read string|null $timezone IANA time zone of the event venue, used to show `event_at` as venue time.
 * @property-read string|null $venue Where the event takes place.
 */
class PaymentLinkEventConfig extends \Flint\FlintObject
{
    protected const FIELDS = ['collect_attendee_names', 'event_at', 'max_total_quantity', 'send_ticket_emails', 'ticket_prefix', 'timezone', 'venue'];
}
