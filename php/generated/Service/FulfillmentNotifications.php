<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   fulfillment_id?: string, // Optional fulfillment ID filter.
 *   order_id?: string, // Optional order ID filter.
 *   fulfillment_event_id?: string, // Optional fulfillment event ID filter.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   channel?: list<'email'>, // Filter by notification channel. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   status?: list<'pending'|'sent'|'failed'|'suppressed'>, // Filter by notification status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   notification_type?: list<'fulfillment_canceled'|'fulfillment_completed'|'fulfillment_delivered'|'fulfillment_dispatched'|'fulfillment_failed'|'fulfillment_no_show'|'fulfillment_ready'|'fulfillment_shipped'|'shipment_delivered'|'shipment_delivery_attempted'|'shipment_exception'|'shipment_out_for_delivery'|'shipment_returned'|'shipment_shipped'>, // Filter by notification type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   expand?: list<'order'>, // Include related objects in the response. Supported expansions: order. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'order'>, // Include related objects in the response. Supported expansions: order. Expansion requires commerce.orders.read. Limits: at most 10 unique expand paths per request.
 * }
 */
final class FulfillmentNotifications extends \Flint\Core\Service
{
    /**
     * List fulfillment notifications
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\FulfillmentNotification>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/fulfillment-notifications', [], $params, null);
    }

    /**
     * Get fulfillment notification
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $fulfillmentNotificationId, #[\SensitiveParameter] array $params = []): \Flint\Model\FulfillmentNotification
    {
        return $this->api->call('GET /v1/fulfillment-notifications/{fulfillment_notification_id}', [$fulfillmentNotificationId], $params, null);
    }
}
