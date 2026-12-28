<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   handle?: string, // Exact, case-sensitive match on the reason's handle, for Flint and merchant reasons.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   query?: string, // Search by return reason ID, handle, name, description, or external reference ID.
 *   source?: list<'flint'|'merchant'>, // Filter by source. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   status?: list<'active'|'archived'|'inactive'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type CreateReturnReasonRequest array{
 *   category_handles?: list<string>, // Catalog category handles this reason applies to. A reason with categories is suggested, and accepted from a customer session, only for order lines whose product is in one of them. A reason with no categories applies to every line. Not product types or tags: use handles from GET /v1/categories. Repeated handles are dropped.
 *   description?: string, // Description, limited to 2048 bytes after trimming surrounding whitespace.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   handle: string, // Stable lower_snake_case identifier. After trimming surrounding whitespace, it must start with a lowercase letter and contain only lowercase letters, digits, and underscores, with 1 through 100 characters.
 *   is_note_required?: bool, // Whether a Return line with this reason needs a buyer_note. Defaults to false.
 *   name: string, // Display name, limited to 1 through 255 bytes after trimming surrounding whitespace. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional. The reason's current version. If it changed, the archive fails with 409 VERSION_CONFLICT and nothing changes.
 * }
 * @phpstan-type UpdateReturnReasonRequest array{
 *   category_handles?: list<string>, // Catalog category handles this reason applies to. A reason with categories is suggested, and accepted from a customer session, only for order lines whose product is in one of them. A reason with no categories applies to every line. Not product types or tags: use handles from GET /v1/categories. Repeated handles are dropped. Requires expected_version.
 *   description?: string|null, // Description, limited to 2048 bytes after trimming surrounding whitespace. Send null to clear it.
 *   expected_version?: int, // Required when any of these fields is present: category_handles.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   is_note_required?: bool, // Whether a Return line with this reason needs a buyer_note.
 *   name?: string, // Display name, limited to 1 through 255 bytes after trimming surrounding whitespace. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   status?: 'active'|'inactive', // Set active to offer the reason or inactive to stop offering it. To archive a merchant reason, use DELETE.
 * }
 */
final class ReturnReasons extends \Flint\Core\Service
{
    /**
     * List return reasons
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\ReturnReason>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/return-reasons', [], $params, null);
    }

    /**
     * Create return reason
     *
     * @param CreateReturnReasonRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnReason
    {
        return $this->api->call('POST /v1/return-reasons', [], $params, $idempotencyKey);
    }

    /**
     * Archive return reason
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $returnReasonId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\ReturnReason
    {
        return $this->api->call('DELETE /v1/return-reasons/{return_reason_id}', [$returnReasonId], $params, $idempotencyKey);
    }

    /**
     * Get return reason
     *
     * @throws \Flint\FlintException
     */
    public function get(string $returnReasonId): \Flint\Model\ReturnReason
    {
        return $this->api->call('GET /v1/return-reasons/{return_reason_id}', [$returnReasonId], null, null);
    }

    /**
     * Update return reason
     *
     * @param UpdateReturnReasonRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $returnReasonId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnReason
    {
        return $this->api->call('PATCH /v1/return-reasons/{return_reason_id}', [$returnReasonId], $params, $idempotencyKey);
    }
}
