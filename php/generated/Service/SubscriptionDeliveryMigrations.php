<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   from_delivery_method_id?: string, // Filter by the delivery method subscriptions are moving from.
 *   status?: list<'pending'|'processing'|'completed'>, // Filter by migration status: pending, processing, or completed. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type CreateSubscriptionDeliveryMigrationRequest array{
 *   from_delivery_method_id: string, // ID of the delivery method whose subscriptions to move. One migration can run for a method at a time.
 *   subscription_plan_id?: string, // Limit the migration to this plan's live subscriptions.
 *   to_delivery_method_id: string, // ID of the active delivery method to move them to. A subscription the new method can't serve is reported as a failure and keeps its current method.
 * }
 * @phpstan-type ListFailuresParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   reason?: list<'method_not_offered'|'destination_not_served'|'rate_unavailable'|'method_unavailable'|'no_longer_applicable'|'not_movable'>, // Filter by the reason a subscription could not be moved. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 */
final class SubscriptionDeliveryMigrations extends \Flint\Core\Service
{
    /**
     * List subscription delivery migrations
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\SubscriptionDeliveryMigration>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/subscription-delivery-migrations', [], $params, null);
    }

    /**
     * Move subscribers to another delivery method
     *
     * @param CreateSubscriptionDeliveryMigrationRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\SubscriptionDeliveryMigration
    {
        return $this->api->call('POST /v1/subscription-delivery-migrations', [], $params, $idempotencyKey);
    }

    /**
     * Get subscription delivery migration
     *
     * @throws \Flint\FlintException
     */
    public function get(string $subscriptionDeliveryMigrationId): \Flint\Model\SubscriptionDeliveryMigration
    {
        return $this->api->call('GET /v1/subscription-delivery-migrations/{subscription_delivery_migration_id}', [$subscriptionDeliveryMigrationId], null, null);
    }

    /**
     * List subscriptions that could not be moved
     *
     * @param ListFailuresParams $params
     * @return \Flint\Page<\Flint\Model\SubscriptionDeliveryMigrationFailure>
     * @throws \Flint\FlintException
     */
    public function listFailures(string $subscriptionDeliveryMigrationId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/subscription-delivery-migrations/{subscription_delivery_migration_id}/failures', [$subscriptionDeliveryMigrationId], $params, null);
    }
}
