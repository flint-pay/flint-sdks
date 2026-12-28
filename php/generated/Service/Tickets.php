<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   payment_link_id?: string, // Only tickets for this event payment link.
 *   order_id?: string, // Only tickets belonging to this order.
 *   status?: list<'issued'|'checked_in'|'voided'>, // Filter by ticket status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   query?: string, // Case-insensitive text search across ticket number, attendee name, buyer name and buyer email. For Dashboard check-in staff it matches ticket number and attendee name only.
 *   sort_by?: 'created_at'|'attendee_name', // Field to sort by. Defaults to created_at; ties are broken by ticket_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   checked_in_after?: string|\DateTimeInterface, // Inclusive lower bound on checked_in_at.
 *   checked_in_before?: string|\DateTimeInterface, // Exclusive upper bound on checked_in_at.
 *   expand?: list<'order'>, // Include related objects in the response. Supported expansions: order. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request. Checkout session credentials cannot use expand on this route.
 * }
 * @phpstan-type LookupTicketRequest array{
 *   admission_code: string, // The 16-character Crockford base32 admission code. Spaces, hyphens and ASCII lowercase are normalized.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'order'>, // Include related objects in the response. Supported expansions: order. Include the order summary. Limits: at most 10 unique expand paths per request. Checkout session credentials cannot use expand on this route.
 * }
 * @phpstan-type UpdateTicketRequest array{
 *   attendee_name: string|null, // The attendee name, 1 to 200 characters after surrounding whitespace is trimmed. Send null to clear it.
 *   expected_version?: int, // The ticket version last read. The change applies only while the ticket is at this version; a stale value returns 409 VERSION_CONFLICT, even when the ticket's status would also refuse the change. Door scanners usually omit it.
 * }
 * @phpstan-type CheckInTicketRequest array{
 *   admission_code?: string, // The 16-character Crockford base32 admission code scanned at the door. Spaces, hyphens and ASCII lowercase are normalized. Omit it to check the ticket in manually.
 *   expected_version?: int, // The ticket version last read. The change applies only while the ticket is at this version; a stale value returns 409 VERSION_CONFLICT, even when the ticket's status would also refuse the change. Door scanners usually omit it.
 * }
 * @phpstan-type TicketVersionRequest array{
 *   expected_version?: int, // The ticket version last read. The change applies only while the ticket is at this version; a stale value returns 409 VERSION_CONFLICT, even when the ticket's status would also refuse the change. Door scanners usually omit it.
 * }
 */
final class Tickets extends \Flint\Core\Service
{
    /**
     * List tickets
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Ticket>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/tickets', [], $params, null);
    }

    /**
     * Look up a ticket
     *
     * @param LookupTicketRequest $params
     * @throws \Flint\FlintException
     */
    public function lookup(#[\SensitiveParameter] array $params): \Flint\Model\TicketLookup
    {
        return $this->api->call('POST /v1/tickets/lookup', [], $params, null);
    }

    /**
     * Get a ticket
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $ticketId, #[\SensitiveParameter] array $params = []): \Flint\Model\Ticket
    {
        return $this->api->call('GET /v1/tickets/{ticket_id}', [$ticketId], $params, null);
    }

    /**
     * Update a ticket
     *
     * @param UpdateTicketRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $ticketId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Ticket
    {
        return $this->api->call('PATCH /v1/tickets/{ticket_id}', [$ticketId], $params, $idempotencyKey);
    }

    /**
     * Check in a ticket
     *
     * @param CheckInTicketRequest $params
     * @throws \Flint\FlintException
     */
    public function checkIn(string $ticketId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Ticket
    {
        return $this->api->call('POST /v1/tickets/{ticket_id}/check-in', [$ticketId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Replace a ticket admission code
     *
     * @param TicketVersionRequest $params
     * @throws \Flint\FlintException
     */
    public function rotateCode(string $ticketId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\TicketWithAdmissionCode
    {
        return $this->api->call('POST /v1/tickets/{ticket_id}/rotate-code', [$ticketId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Undo a ticket check-in
     *
     * @param TicketVersionRequest $params
     * @throws \Flint\FlintException
     */
    public function undoCheckIn(string $ticketId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Ticket
    {
        return $this->api->call('POST /v1/tickets/{ticket_id}/undo-check-in', [$ticketId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Void a ticket
     *
     * @param TicketVersionRequest $params
     * @throws \Flint\FlintException
     */
    public function void(string $ticketId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Ticket
    {
        return $this->api->call('POST /v1/tickets/{ticket_id}/void', [$ticketId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
