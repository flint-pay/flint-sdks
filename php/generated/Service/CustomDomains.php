<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   type?: list<'checkout'|'customer_account'>, // Return domains of these types. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   status?: list<'provisioning'|'active'|'attention_required'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type CreateCustomDomainRequest array{
 *   hostname: string, // Hostname to configure, such as checkout.example.com or account.example.com.
 *   type: 'checkout'|'customer_account', // Whether the hostname serves checkout pages or the customer account Flint hosts.
 * }
 */
final class CustomDomains extends \Flint\Core\Service
{
    /**
     * List custom domains
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\CustomDomain>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/custom-domains', [], $params, null);
    }

    /**
     * Create a custom domain
     *
     * @param CreateCustomDomainRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CustomDomain
    {
        return $this->api->call('POST /v1/custom-domains', [], $params, $idempotencyKey);
    }

    /**
     * Archive a custom domain
     *
     * @throws \Flint\FlintException
     */
    public function delete(string $customDomainId, ?string $idempotencyKey = null): \Flint\Model\CustomDomain
    {
        return $this->api->call('DELETE /v1/custom-domains/{custom_domain_id}', [$customDomainId], null, $idempotencyKey);
    }

    /**
     * Get a custom domain
     *
     * @throws \Flint\FlintException
     */
    public function get(string $customDomainId): \Flint\Model\CustomDomain
    {
        return $this->api->call('GET /v1/custom-domains/{custom_domain_id}', [$customDomainId], null, null);
    }

    /**
     * Validate a custom domain
     *
     * @throws \Flint\FlintException
     */
    public function validate(string $customDomainId, ?string $idempotencyKey = null): \Flint\Model\CustomDomain
    {
        return $this->api->call('POST /v1/custom-domains/{custom_domain_id}/validate', [$customDomainId], null, $idempotencyKey);
    }
}
