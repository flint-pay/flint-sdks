<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   alias?: string, // Exact-match filter on the lowercase list alias. No whitespace or case normalization is applied.
 *   status?: list<'active'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type CreateRiskListRequest array{
 *   alias: string, // Name rules use to refer to this list: a lowercase letter, then up to 127 lowercase letters, digits, or underscores. It can't be changed after creation.
 *   item_type: 'card_fingerprint'|'card_bin'|'email'|'email_domain'|'ip_address'|'country'|'customer_id'|'string'|'case_sensitive_string', // Values are trimmed and compared exactly after item-type normalization for deduplication and membership. card_fingerprint is the 32-character hexadecimal value from PaymentMethod.fingerprint and is lowercased; case_sensitive_string preserves case and Unicode composition. string and email are lowercased, with accents preserved. email requires a bare address. email_domain is lowercased, has one final dot removed, and converts internationalized domains to ASCII. ip_address uses canonical IP form, including IPv4-mapped IPv6 conversion to IPv4. country uses uppercase ISO codes. card_bin preserves 6 through 8 digits, including leading zeros, and matches the full value. customer_id preserves the validated ID.
 *   name: string, // Display name of the list. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional risk list version last read by the caller.
 * }
 * @phpstan-type UpdateRiskListRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   name: string, // Name of a merchant-created risk list. It can't be cleared. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 * @phpstan-type ListItemsParams array{
 *   value?: string, // Exact-match filter after normalization for the parent list's item_type. Accepts 1 through 512 Unicode characters, following the same normalization as item creation. Commas are literal. Values are trimmed and compared exactly after item-type normalization for deduplication and membership. card_fingerprint is the 32-character hexadecimal value from PaymentMethod.fingerprint and is lowercased; case_sensitive_string preserves case and Unicode composition. string and email are lowercased, with accents preserved. email requires a bare address. email_domain is lowercased, has one final dot removed, and converts internationalized domains to ASCII. ip_address uses canonical IP form, including IPv4-mapped IPv6 conversion to IPv4. country uses uppercase ISO codes. card_bin preserves 6 through 8 digits, including leading zeros, and matches the full value. customer_id preserves the validated ID.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type AddRiskListItemsRequest array{
 *   values: list<string>, // Values to add to the risk list, in request order. Values are trimmed and compared exactly after item-type normalization for deduplication and membership. card_fingerprint is the 32-character hexadecimal value from PaymentMethod.fingerprint and is lowercased; case_sensitive_string preserves case and Unicode composition. string and email are lowercased, with accents preserved. email requires a bare address. email_domain is lowercased, has one final dot removed, and converts internationalized domains to ASCII. ip_address uses canonical IP form, including IPv4-mapped IPv6 conversion to IPv4. country uses uppercase ISO codes. card_bin preserves 6 through 8 digits, including leading zeros, and matches the full value. customer_id preserves the validated ID.
 * }
 */
final class RiskLists extends \Flint\Core\Service
{
    /**
     * List risk lists
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\RiskList>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/risk-lists', [], $params, null);
    }

    /**
     * Create a risk list
     *
     * @param CreateRiskListRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\RiskList
    {
        return $this->api->call('POST /v1/risk-lists', [], $params, $idempotencyKey);
    }

    /**
     * Retire a risk list
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $riskListId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\RiskList
    {
        return $this->api->call('DELETE /v1/risk-lists/{risk_list_id}', [$riskListId], $params, $idempotencyKey);
    }

    /**
     * Get a risk list
     *
     * @throws \Flint\FlintException
     */
    public function get(string $riskListId): \Flint\Model\RiskList
    {
        return $this->api->call('GET /v1/risk-lists/{risk_list_id}', [$riskListId], null, null);
    }

    /**
     * Update a risk list
     *
     * @param UpdateRiskListRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $riskListId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\RiskList
    {
        return $this->api->call('PATCH /v1/risk-lists/{risk_list_id}', [$riskListId], $params, $idempotencyKey);
    }

    /**
     * List risk list items
     *
     * @param ListItemsParams $params
     * @return \Flint\Page<\Flint\Model\RiskListItem>
     * @throws \Flint\FlintException
     */
    public function listItems(string $riskListId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/risk-lists/{risk_list_id}/items', [$riskListId], $params, null);
    }

    /**
     * Add risk list items
     *
     * @param AddRiskListItemsRequest $params
     * @throws \Flint\FlintException
     */
    public function createItems(string $riskListId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\AddRiskListItemsResult
    {
        return $this->api->call('POST /v1/risk-lists/{risk_list_id}/items', [$riskListId], $params, $idempotencyKey);
    }

    /**
     * Delete a risk list item
     *
     * @throws \Flint\FlintException
     */
    public function deleteItem(string $riskListId, string $riskListItemId, ?string $idempotencyKey = null): \Flint\Model\RiskListItem
    {
        return $this->api->call('DELETE /v1/risk-lists/{risk_list_id}/items/{risk_list_item_id}', [$riskListId, $riskListItemId], null, $idempotencyKey);
    }

    /**
     * Get a risk list item
     *
     * @throws \Flint\FlintException
     */
    public function getItem(string $riskListId, string $riskListItemId): \Flint\Model\RiskListItem
    {
        return $this->api->call('GET /v1/risk-lists/{risk_list_id}/items/{risk_list_item_id}', [$riskListId, $riskListItemId], null, null);
    }
}
