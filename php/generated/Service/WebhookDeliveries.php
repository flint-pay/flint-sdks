<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   webhook_event_id?: string, // Filter by an exact webhook event ID. Returns an empty page when no visible deliveries match.
 *   webhook_endpoint_id?: string, // Filter by an exact webhook endpoint ID, including deleted endpoints. Returns an empty page when no visible deliveries match.
 *   status?: list<'pending'|'delivered'|'failed'|'suppressed'>, // Filter by delivery status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type CreateWebhookDeliveryRequest array{
 *   reason_message?: string, // Your note explaining this action.
 *   webhook_endpoint_id: string, // Active endpoint that currently subscribes to the event.
 *   webhook_event_id: string, // Retained webhook event to deliver.
 * }
 * @phpstan-type ListAttemptsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type ResendWebhookDeliveryRequest array{
 *   reason_message?: string, // Your note explaining this action.
 * }
 */
final class WebhookDeliveries extends \Flint\Core\Service
{
    /**
     * List webhook deliveries
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\WebhookDelivery>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/webhook-deliveries', [], $params, null);
    }

    /**
     * Create webhook delivery
     *
     * @param CreateWebhookDeliveryRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\WebhookDelivery
    {
        return $this->api->call('POST /v1/webhook-deliveries', [], $params, $idempotencyKey);
    }

    /**
     * Get webhook delivery
     *
     * @throws \Flint\FlintException
     */
    public function get(string $webhookDeliveryId): \Flint\Model\WebhookDelivery
    {
        return $this->api->call('GET /v1/webhook-deliveries/{webhook_delivery_id}', [$webhookDeliveryId], null, null);
    }

    /**
     * List webhook delivery attempts
     *
     * @param ListAttemptsParams $params
     * @return \Flint\Page<\Flint\Model\WebhookDeliveryAttempt>
     * @throws \Flint\FlintException
     */
    public function listAttempts(string $webhookDeliveryId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/webhook-deliveries/{webhook_delivery_id}/attempts', [$webhookDeliveryId], $params, null);
    }

    /**
     * Resend webhook delivery
     *
     * @param ResendWebhookDeliveryRequest $params
     * @throws \Flint\FlintException
     */
    public function resend(string $webhookDeliveryId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\WebhookDeliveryAction
    {
        return $this->api->call('POST /v1/webhook-deliveries/{webhook_delivery_id}/resend', [$webhookDeliveryId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
