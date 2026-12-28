<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   handle?: string, // Exact handle match. Handles are lowercase, so matching is case-sensitive with no normalization; a value that isn't a valid handle returns 400 INVALID_REQUEST.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   query?: string, // Search across category ID, external reference ID, handle, name, and description. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as ctg_01.
 *   sort_by?: 'handle'|'created_at'|'updated_at', // Field to sort by. Defaults to handle; ties are broken by category_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to asc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreateCategoryRequest array{
 *   description?: string, // Description of the category.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   handle?: string, // Unique category handle, using lowercase letters, digits, and single hyphens between words. Cannot be changed after creation.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Category name shown to buyers. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional resource version last read by the caller.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateCategoryRequest array{
 *   description?: string|null, // Send null to clear it.
 *   expected_version?: int, // Category version last read by the caller. Optional for updates.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. This operation also limits the metadata object you send, before merging: at most 50 keys, counting null deletions, each key 1 to 256 Unicode code points, and at most 32768 UTF-8 bytes of keys plus values.
 *   name?: string, // Category name shown to buyers. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 */
final class Categories extends \Flint\Core\Service
{
    /**
     * List categories
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Category>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/categories', [], $params, null);
    }

    /**
     * Create category
     *
     * @param CreateCategoryRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Category
    {
        return $this->api->call('POST /v1/categories', [], $params, $idempotencyKey);
    }

    /**
     * Delete category
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $categoryId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Category
    {
        return $this->api->call('DELETE /v1/categories/{category_id}', [$categoryId], $params, $idempotencyKey);
    }

    /**
     * Get category
     *
     * @throws \Flint\FlintException
     */
    public function get(string $categoryId): \Flint\Model\Category
    {
        return $this->api->call('GET /v1/categories/{category_id}', [$categoryId], null, null);
    }

    /**
     * Update category
     *
     * @param UpdateCategoryRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $categoryId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Category
    {
        return $this->api->call('PATCH /v1/categories/{category_id}', [$categoryId], $params, $idempotencyKey);
    }
}
