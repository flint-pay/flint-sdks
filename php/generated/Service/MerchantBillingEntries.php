<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   type?: list<'event_fee'|'invoice'|'custom_domain'|'custom_domain_collection'|'correction'|'credit_issued'|'credit_applied'|'credit_refunded'|'collection'|'collection_reversal'|'write_off'>, // Filter by one or more merchant billing entry types. Repeat or comma-separate values. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   currency?: string, // Filter by currency. Currency is normalized to uppercase.
 *   occurred_after?: string|\DateTimeInterface, // Inclusive lower bound on occurred_at.
 *   occurred_before?: string|\DateTimeInterface, // Exclusive upper bound on occurred_at.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   payment_intent_id?: string, // Filter by Flint payment intent ID.
 *   dispute_id?: string, // Filter by Flint dispute ID.
 *   merchant_billing_invoice_id?: string, // Filter by Flint merchant billing invoice ID.
 *   balance_transaction_id?: string, // Filter by Flint balance transaction ID.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 */
final class MerchantBillingEntries extends \Flint\Core\Service
{
    /**
     * List merchant billing entries
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\MerchantBillingEntry>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/merchant-billing-entries', [], $params, null);
    }
}
