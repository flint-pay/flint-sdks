<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $admission_code The 16-character Crockford base32 admission code to show as a QR code and print as XXXX-XXXX-XXXX-XXXX. A bearer secret. Absent when the ticket is voided, on orders whose buyer_email differs from the email Flint verified, and for sessions Flint didn't verify: merchant access links, customer sessions created with an API key, links emailed to another address, and checkout links a merchant reads or requests after payment.
 * @property-read string|null $attendee_name Attendee name. Null when none was given.
 * @property-read string|null $checked_in_at When the ticket was admitted. Voiding a ticket preserves its check-in time. Null when there is no check-in on record.
 * @property-read string $created_at When the ticket was issued.
 * @property-read \Flint\Model\BuyerTicketEvent|null $event The event details the order captured at checkout. Absent when the order didn't record them.
 * @property-read string $order_id The buyer's order that purchased this ticket.
 * @property-read 'issued'|'checked_in'|'voided'|string $status The admission lifecycle.
 * @property-read string $ticket_id Unique ticket identity with the tkt_ prefix.
 * @property-read string $ticket_number The event prefix and sequence, such as GAL001. It doesn't admit anyone on its own.
 * @property-read string|null $tier_name Name of the ticket tier on the purchased order line.
 */
class BuyerTicket extends \Flint\FlintObject
{
    protected const FIELDS = ['admission_code', 'attendee_name', 'checked_in_at', 'created_at', 'event', 'order_id', 'status', 'ticket_id', 'ticket_number', 'tier_name'];
    protected const TYPES = [
        'event' => \Flint\Model\BuyerTicketEvent::class,
    ] + parent::TYPES;
}
