<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   partner_app_id?: string, // Exact match on the partner app.
 *   currency?: string, // Exact match on the ISO 4217 currency code.
 * }
 */
final class PlatformFeeBalances extends \Flint\Core\Service
{
    /**
     * List platform fee balances
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\PlatformFeeBalance>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/platform-fee-balances', [], $params, null);
    }
}
