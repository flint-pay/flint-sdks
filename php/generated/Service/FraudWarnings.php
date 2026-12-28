<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   is_actionable?: bool, // Filter by whether a proactive fraudulent refund can still prevent a dispute.
 *   payment_intent_id?: string, // Filter by Flint payment intent ID.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   expand?: list<'dispute'|'payment_intent'>, // Include related objects in the response. Supported expansions: dispute, payment_intent. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'dispute'|'payment_intent'>, // Include related objects in the response. Supported expansions: dispute, payment_intent. Expansion requires risk.read plus the read scope for each expanded resource. Limits: at most 10 unique expand paths per request.
 * }
 */
final class FraudWarnings extends \Flint\Core\Service
{
    /**
     * List early fraud warnings
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\FraudWarning>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/fraud-warnings', [], $params, null);
    }

    /**
     * Get an early fraud warning
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $fraudWarningId, #[\SensitiveParameter] array $params = []): \Flint\Model\FraudWarning
    {
        return $this->api->call('GET /v1/fraud-warnings/{fraud_warning_id}', [$fraudWarningId], $params, null);
    }
}
