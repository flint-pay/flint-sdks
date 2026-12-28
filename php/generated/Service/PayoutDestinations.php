<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   currency?: string, // Optional 3-letter currency filter.
 *   type?: list<'bank_account'|'debit_card'>, // Optional payout destination type filter. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   status?: list<'pending'|'active'|'verification_required'|'disabled'|'archived'|'failed'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   available_payout_methods?: list<'standard'>, // Optional available payout method filter. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   is_default_for_currency?: bool, // Whether to return only destinations that are the default for their currency.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional payout destination version last read by the caller.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdatePayoutDestinationRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 * }
 */
final class PayoutDestinations extends \Flint\Core\Service
{
    /**
     * List payout destinations
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\PayoutDestination>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/payout-destinations', [], $params, null);
    }

    /**
     * Delete a payout destination
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $payoutDestinationId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\PayoutDestination
    {
        return $this->api->call('DELETE /v1/payout-destinations/{payout_destination_id}', [$payoutDestinationId], $params, $idempotencyKey);
    }

    /**
     * Get a payout destination
     *
     * @throws \Flint\FlintException
     */
    public function get(string $payoutDestinationId): \Flint\Model\PayoutDestination
    {
        return $this->api->call('GET /v1/payout-destinations/{payout_destination_id}', [$payoutDestinationId], null, null);
    }

    /**
     * Update payout destination metadata
     *
     * @param UpdatePayoutDestinationRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $payoutDestinationId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PayoutDestination
    {
        return $this->api->call('PATCH /v1/payout-destinations/{payout_destination_id}', [$payoutDestinationId], $params, $idempotencyKey);
    }
}
