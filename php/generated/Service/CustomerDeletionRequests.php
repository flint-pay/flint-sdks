<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   status?: list<'pending_review'|'processing'|'completed'|'rejected'|'failed'>, // Only return requests in this lifecycle state. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   customer_id?: string, // Only return requests for this Flint customer ID.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type CreateCustomerDeletionRequest array{
 *   customer_id: string, // Flint customer ID of the customer to delete.
 * }
 * @phpstan-type ResolveCustomerDeletionRequest array{
 *   cancel_subscriptions?: bool, // When decision is approve, cancel every non-canceled subscription immediately before erasure. Defaults to false. Saved on first approval; omit on retries or send the original value.
 *   decision: 'approve'|'reject', // Whether to erase the customer's personal data or keep the customer as is.
 *   decision_reason?: string, // Optional plain-text explanation visible to the buyer. Only allowed when decision is reject. Trimmed before storage; must contain 1 to 500 characters after trimming. `null` is not allowed. Reasons are erased if the customer is later deleted.
 *   remove_payment_methods?: bool, // When decision is approve, archive active and pending saved payment methods before erasure. Defaults to false. Subscriptions are canceled first when both options are selected. Saved on first approval; omit on retries or send the original value.
 * }
 */
final class CustomerDeletionRequests extends \Flint\Core\Service
{
    /**
     * List customer deletion requests
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\CustomerDeletionRequest>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/customer-deletion-requests', [], $params, null);
    }

    /**
     * Request customer account deletion
     *
     * @param CreateCustomerDeletionRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CustomerDeletionRequest
    {
        return $this->api->call('POST /v1/customer-deletion-requests', [], $params, $idempotencyKey);
    }

    /**
     * Get a customer deletion request
     *
     * @throws \Flint\FlintException
     */
    public function get(string $customerDeletionRequestId): \Flint\Model\CustomerDeletionRequest
    {
        return $this->api->call('GET /v1/customer-deletion-requests/{customer_deletion_request_id}', [$customerDeletionRequestId], null, null);
    }

    /**
     * Resolve a customer deletion request
     *
     * @param ResolveCustomerDeletionRequest $params
     * @throws \Flint\FlintException
     */
    public function resolve(string $customerDeletionRequestId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CustomerDeletionRequest
    {
        return $this->api->call('POST /v1/customer-deletion-requests/{customer_deletion_request_id}/resolve', [$customerDeletionRequestId], $params, $idempotencyKey);
    }
}
