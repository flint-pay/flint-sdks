<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   partner_app_id?: string, // Exact match on the partner app.
 *   partner_app_install_id?: string, // Exact match on the install whose token created the payment.
 *   merchant_id?: string, // Exact match on the installed merchant charged the fee.
 *   payment_intent_id?: string, // Exact match on the payment the fee rides on.
 *   subscription_id?: string, // Exact match on the subscription.
 *   invoice_id?: string, // Exact match on the invoice.
 *   payment_link_id?: string, // Exact match on the payment link.
 *   status?: list<'pending'|'succeeded'|'canceled'>, // Statuses to include. Omit it to list every status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 * }
 */
final class PlatformFees extends \Flint\Core\Service
{
    /**
     * List platform fees
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\PlatformFee>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/platform-fees', [], $params, null);
    }

    /**
     * Get a platform fee
     *
     * @throws \Flint\FlintException
     */
    public function get(string $platformFeeId): \Flint\Model\PlatformFee
    {
        return $this->api->call('GET /v1/platform-fees/{platform_fee_id}', [$platformFeeId], null, null);
    }
}
