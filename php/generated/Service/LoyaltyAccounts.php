<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   loyalty_program_id?: string, // Exact loyalty program ID.
 *   customer_id?: string, // Exact customer ID.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreateLoyaltyAccountRequest array{
 *   customer_id: string, // The Flint ID of the customer.
 *   loyalty_program_id: string, // The Flint ID of the program.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   status?: 'active'|'inactive', // The initial account status. Defaults to active.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Version last read by the caller.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateLoyaltyAccountRequest array{
 *   expected_version?: int, // Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with the current version. Retrieve the resource and rebuild the request before retrying.
 *   metadata?: MetadataPatchInput|null, // Merchant-defined key-value patch. Send null to clear all merchant metadata.
 *   status?: 'active'|'inactive', // Set active to resume the account or inactive to pause it.
 * }
 */
final class LoyaltyAccounts extends \Flint\Core\Service
{
    /**
     * List loyalty accounts
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\LoyaltyAccount>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/loyalty-accounts', [], $params, null);
    }

    /**
     * Create a loyalty account
     *
     * @param CreateLoyaltyAccountRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\LoyaltyAccount
    {
        return $this->api->call('POST /v1/loyalty-accounts', [], $params, $idempotencyKey);
    }

    /**
     * Archive a loyalty account
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $loyaltyAccountId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\LoyaltyAccount
    {
        return $this->api->call('DELETE /v1/loyalty-accounts/{loyalty_account_id}', [$loyaltyAccountId], $params, $idempotencyKey);
    }

    /**
     * Get a loyalty account
     *
     * @throws \Flint\FlintException
     */
    public function get(string $loyaltyAccountId): \Flint\Model\LoyaltyAccount
    {
        return $this->api->call('GET /v1/loyalty-accounts/{loyalty_account_id}', [$loyaltyAccountId], null, null);
    }

    /**
     * Update a loyalty account
     *
     * @param UpdateLoyaltyAccountRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $loyaltyAccountId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\LoyaltyAccount
    {
        return $this->api->call('PATCH /v1/loyalty-accounts/{loyalty_account_id}', [$loyaltyAccountId], $params, $idempotencyKey);
    }
}
