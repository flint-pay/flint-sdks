<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   payment_intent_id?: string, // Exact match on the payment intent.
 *   collecting_merchant_id?: string, // Exact match on the collecting merchant.
 *   seller_merchant_id?: string, // Exact match on the seller.
 *   partner_app_id?: string, // Exact match on the partner app.
 *   partner_app_install_id?: string, // Exact match on the install.
 *   external_reference_id?: string, // Exact, case-sensitive match on the collecting merchant's external identifier.
 *   status?: list<'pending'|'processing'|'succeeded'|'failed'|'canceled'>, // Statuses to include. Omit to include all statuses. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 * }
 */
final class PaymentSplits extends \Flint\Core\Service
{
    /**
     * List payment splits
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\PaymentSplit>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/payment-splits', [], $params, null);
    }

    /**
     * Get a payment split
     *
     * @throws \Flint\FlintException
     */
    public function get(string $paymentSplitId): \Flint\Model\PaymentSplit
    {
        return $this->api->call('GET /v1/payment-splits/{payment_split_id}', [$paymentSplitId], null, null);
    }
}
