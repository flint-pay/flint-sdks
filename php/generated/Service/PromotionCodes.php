<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   promotion_id?: string, // Exact match on the parent promotion ID.
 *   customer_id?: string, // Exact match on the customer bound to the code. Unbound codes are excluded.
 *   code?: string, // Exact match that ignores case but distinguishes accents: CAFÉ matches café, but not CAFE. This is the same rule that makes promotion codes unique. Codes preserve their original spelling. Leading and trailing whitespace are rejected, not trimmed.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   availability?: list<'available'|'inactive'|'expired'|'exhausted'|'promotion_unavailable'>, // Filter by whether a code can be redeemed now or why it cannot. available matches available: true; every other value matches unavailable_reason. Values are ORed and ANDed with status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   sort_by?: 'created_at'|'updated_at', // Field to sort by. Defaults to created_at; ties are broken by promotion_code_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   expand?: list<'promotion'>, // Include related objects in the response. Supported expansions: promotion. Expand each code's parent promotion. Expansion requires commerce.promotions.read. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreatePromotionCodeRequest array{
 *   code: string, // Code a buyer enters to redeem the promotion.
 *   customer_id?: string|null, // Only this identified customer can redeem the code. The customer must belong to the same merchant and environment. A checkout may use its merchant-named or email-verified customer; a typed email does not identify a customer. Omit or send null to create an unbound code.
 *   expires_at?: string|\DateTimeInterface, // When the code stops being redeemable, as an absolute RFC3339 timestamp. Omit for no expiry.
 *   max_uses?: int, // Maximum number of times this code can be redeemed. Omit for no redemption limit.
 *   metadata?: MetadataInput, // Key-value data you attach to the promotion code.
 *   promotion_id: string, // Flint promotion ID that owns this code.
 *   status?: 'active'|'inactive', // Lifecycle status. Defaults to active; send inactive to create a code that cannot be redeemed.
 *   timezone?: string, // IANA zone the code's times were entered in, used for display. expires_at is an absolute timestamp, so this does not change when the code expires.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional resource version last read by the caller.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdatePromotionCodeRequest array{
 *   customer_id?: string|null, // Only this identified customer can redeem the code. The customer must belong to the same merchant and environment. A checkout may use its merchant-named or email-verified customer; a typed email does not identify a customer. Omit to preserve the binding; send a customer ID to bind or rebind the code, or null to remove the binding.
 *   expected_version?: int, // Promotion code version last read by the caller. Optional for updates.
 *   expires_at?: string|\DateTimeInterface|null, // Absolute RFC3339 expiry timestamp. Omission keeps the stored value; null clears it.
 *   max_uses?: int|null, // Maximum number of times this code can be redeemed. Send null to remove the redemption limit.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   status?: 'active'|'inactive', // Lifecycle status: active or inactive.
 *   timezone?: string|null, // IANA zone the code's times were entered in, used for display. expires_at is an absolute timestamp, so this does not change when the code expires. Send null to clear it.
 * }
 */
final class PromotionCodes extends \Flint\Core\Service
{
    /**
     * List promotion codes
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\PromotionCode>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/promotion-codes', [], $params, null);
    }

    /**
     * Create promotion code
     *
     * @param CreatePromotionCodeRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PromotionCode
    {
        return $this->api->call('POST /v1/promotion-codes', [], $params, $idempotencyKey);
    }

    /**
     * Archive promotion code
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $promotionCodeId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\PromotionCode
    {
        return $this->api->call('DELETE /v1/promotion-codes/{promotion_code_id}', [$promotionCodeId], $params, $idempotencyKey);
    }

    /**
     * Get promotion code
     *
     * @throws \Flint\FlintException
     */
    public function get(string $promotionCodeId): \Flint\Model\PromotionCode
    {
        return $this->api->call('GET /v1/promotion-codes/{promotion_code_id}', [$promotionCodeId], null, null);
    }

    /**
     * Update promotion code
     *
     * @param UpdatePromotionCodeRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $promotionCodeId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PromotionCode
    {
        return $this->api->call('PATCH /v1/promotion-codes/{promotion_code_id}', [$promotionCodeId], $params, $idempotencyKey);
    }
}
