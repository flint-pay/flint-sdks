<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   status?: list<'active'|'inactive'>, // Filter by status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   domain_name?: string, // Exact hostname filter after trimming whitespace and converting to lowercase. Accepts an ASCII fully-qualified hostname without a URL, port, wildcard, or IP address. Matches the entire stored domain name.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type CreatePaymentMethodDomainRequest array{
 *   domain_name: string, // Exact fully-qualified hostname to register. Limited to 253 characters (Unicode code points) before trimming whitespace and lowercasing. The resulting hostname uses ASCII characters only. Do not include a scheme, path, port, IP address, or wildcard.
 * }
 * @phpstan-type UpdatePaymentMethodDomainRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   status: 'active'|'inactive', // Whether wallet buttons are on for the hostname. active registers it on your current payment account and checks it again; inactive turns wallet buttons off.
 * }
 */
final class PaymentMethodDomains extends \Flint\Core\Service
{
    /**
     * List payment method domains
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\PaymentMethodDomain>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/payment-method-domains', [], $params, null);
    }

    /**
     * Register payment method domain
     *
     * @param CreatePaymentMethodDomainRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PaymentMethodDomain
    {
        return $this->api->call('POST /v1/payment-method-domains', [], $params, $idempotencyKey);
    }

    /**
     * Get payment method domain
     *
     * @throws \Flint\FlintException
     */
    public function get(string $paymentMethodDomainId): \Flint\Model\PaymentMethodDomain
    {
        return $this->api->call('GET /v1/payment-method-domains/{payment_method_domain_id}', [$paymentMethodDomainId], null, null);
    }

    /**
     * Update payment method domain
     *
     * @param UpdatePaymentMethodDomainRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $paymentMethodDomainId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PaymentMethodDomain
    {
        return $this->api->call('PATCH /v1/payment-method-domains/{payment_method_domain_id}', [$paymentMethodDomainId], $params, $idempotencyKey);
    }
}
