<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $admission_code The ticket's 16-character Crockford base32 admission code, the value its QR code holds. A bearer secret: only the paid checkout session's own paying credential receives it, on its own order's tickets that aren't voided. A checkout credential from a launch URL a merchant reads or requests after payment never does. Returned only to the checkout credential; never in webhook payloads.
 * @property-read string $admission_code_last4 Last four characters of the current admission code.
 * @property-read string|null $attendee_name Optional attendee name. Null when not supplied.
 * @property-read 'admission_code'|'manual'|string|null $check_in_method How the ticket was admitted. Voiding a ticket preserves its check-in method. Null when there is no check-in on record.
 * @property-read string|null $checked_in_at When the ticket was admitted. Voiding a ticket preserves its check-in time. Null when there is no check-in on record.
 * @property-read string $created_at When the ticket was issued.
 * @property-read \Flint\Model\ExpandedOrderSummary|null $order Order summary, present only with expand=order. Requires commerce.orders.read.
 * @property-read string $order_id The order that purchased this ticket.
 * @property-read string $order_line_item_id The purchased ticket tier.
 * @property-read string $payment_link_id The event payment link.
 * @property-read string|null $payment_link_line_item_key The payment link's line item key at purchase. Use it with payment_link_id to identify the tier when names repeat. Omitted when the order line has no stored key.
 * @property-read 'issued'|'checked_in'|'voided'|string $status The admission lifecycle.
 * @property-read list<'check_in'|'undo_check_in'|'void'|string> $supported_actions Actions currently offered for this ticket.
 * @property-read string $ticket_id Unique ticket identity with the tkt_ prefix.
 * @property-read string $ticket_number The event prefix and sequence, such as GAL001. Numbers are never reused and do not authorize entry.
 * @property-read string|null $tier_name Name of the ticket tier on the purchased order line.
 * @property-read string $updated_at When the ticket last changed.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 * @property-read string|null $voided_at When the ticket was permanently voided. Null when the ticket has not been voided.
 */
class Ticket extends \Flint\FlintObject
{
    protected const FIELDS = ['admission_code', 'admission_code_last4', 'attendee_name', 'check_in_method', 'checked_in_at', 'created_at', 'order', 'order_id', 'order_line_item_id', 'payment_link_id', 'payment_link_line_item_key', 'status', 'supported_actions', 'ticket_id', 'ticket_number', 'tier_name', 'updated_at', 'version', 'voided_at'];
    protected const TYPES = [
        'order' => \Flint\Model\ExpandedOrderSummary::class,
    ] + parent::TYPES;
}
