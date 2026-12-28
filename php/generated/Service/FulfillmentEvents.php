<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   fulfillment_id?: string, // Optional fulfillment ID filter.
 *   shipment_id?: string, // Optional shipment ID filter.
 *   package_id?: string, // Optional package ID filter.
 *   order_id?: string, // Optional order ID filter.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   event_type?: list<'carrier_scan'|'status_changed'|'shipped'|'in_transit'|'out_for_delivery'|'delivered'|'delivery_attempted'|'tracking_updated'|'exception'|'returned'|'custom'>, // Filter by fulfillment event type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   external_system?: string, // Filter by external system identifier.
 *   external_event_id?: string, // Filter by external provider event ID.
 *   occurred_after?: string|\DateTimeInterface, // Inclusive lower bound on occurred_at.
 *   occurred_before?: string|\DateTimeInterface, // Exclusive upper bound on occurred_at.
 *   sort_by?: 'received_at'|'occurred_at', // Field to sort by. Defaults to received_at; ties are broken by fulfillment_event_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   expand?: list<'order'>, // Include related objects in the response. Supported expansions: order. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type CreateFulfillmentEventRequest array{
 *   custom_details?: array<string, string>, // Free-form details attached to the event.
 *   event_type: 'carrier_scan'|'custom', // What kind of event this records.
 *   external_event_id?: string, // Event identifier assigned by that integration. Flint records a repeated pair of `external_system` and `external_event_id` once.
 *   external_status?: string, // Status supplied by that integration.
 *   external_system?: string, // Integration that supplied the event.
 *   fulfillment_id: string, // Fulfillment that owns this event.
 *   location_description?: string, // Where the event happened, such as `Louisville, KY`.
 *   message?: string, // Human-readable text describing the event.
 *   occurred_at?: string|\DateTimeInterface, // Provider event timestamp.
 *   package_id?: string, // Nested package associated with this observational event. Flint resolves and validates its shipment and fulfillment ownership.
 *   shipment_id?: string, // Nested shipment associated with this observational event. Flint validates that it belongs to fulfillment_id.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'order'>, // Include related objects in the response. Supported expansions: order. Expansion requires commerce.orders.read. Limits: at most 10 unique expand paths per request.
 * }
 */
final class FulfillmentEvents extends \Flint\Core\Service
{
    /**
     * List fulfillment events
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\FulfillmentEvent>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/fulfillment-events', [], $params, null);
    }

    /**
     * Create fulfillment event
     *
     * @param CreateFulfillmentEventRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\FulfillmentEvent
    {
        return $this->api->call('POST /v1/fulfillment-events', [], $params, $idempotencyKey);
    }

    /**
     * Get fulfillment event
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $fulfillmentEventId, #[\SensitiveParameter] array $params = []): \Flint\Model\FulfillmentEvent
    {
        return $this->api->call('GET /v1/fulfillment-events/{fulfillment_event_id}', [$fulfillmentEventId], $params, null);
    }
}
