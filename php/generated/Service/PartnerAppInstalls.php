<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   partner_app_id?: string, // Filter by app ID.
 *   status?: list<'pending_exchange'|'active'|'revoked'>, // Filter by install status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 */
final class PartnerAppInstalls extends \Flint\Core\Service
{
    /**
     * List installed partner apps
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\PartnerAppInstall>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/partner-app-installs', [], $params, null);
    }

    /**
     * Remove connected partner app
     *
     * @throws \Flint\FlintException
     */
    public function revoke(string $partnerAppInstallId, ?string $idempotencyKey = null): \Flint\Model\PartnerAppInstallWithEndedAccess
    {
        return $this->api->call('POST /v1/partner-app-installs/{partner_app_install_id}/revoke', [$partnerAppInstallId], null, $idempotencyKey);
    }
}
