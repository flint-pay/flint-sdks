<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   partner_app_id?: string, // Exact match on the partner app.
 *   status?: list<'pending'|'succeeded'|'failed'>, // Statuses to include. Omit it to list every status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 * }
 */
final class PlatformFeePayouts extends \Flint\Core\Service
{
    /**
     * List platform fee payouts
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\PlatformFeePayout>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/platform-fee-payouts', [], $params, null);
    }

    /**
     * Get a platform fee payout
     *
     * @throws \Flint\FlintException
     */
    public function get(string $platformFeePayoutId): \Flint\Model\PlatformFeePayout
    {
        return $this->api->call('GET /v1/platform-fee-payouts/{platform_fee_payout_id}', [$platformFeePayoutId], null, null);
    }
}
