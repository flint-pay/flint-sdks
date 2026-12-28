<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   cash_out_reference?: string, // Exact, case-sensitive filter on your reference for the cash paid to the buyer outside Flint. Matches only cash_out transactions.
 *   gift_card_id?: string, // Exact, case-sensitive filter.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   order_id?: string, // Exact, case-sensitive filter.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   posted_after?: string|\DateTimeInterface, // Inclusive lower bound on posted_at.
 *   posted_before?: string|\DateTimeInterface, // Exclusive upper bound on posted_at.
 *   source_id?: string, // Exact, case-sensitive filter.
 *   source_type?: list<'gift_card_funding_disposition'|'gift_card_load'|'gift_card_redemption'|'purchase_refund_allocation'|'refund'|'refund_allocation'>, // Exact, case-sensitive filter. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   transaction_type?: list<'load'|'import'|'redeem'|'refund'|'refund_transfer'|'adjustment'|'cash_out'|'purchase_reversal'|'funding_loss_accepted'|'purchase_refund_recovery'|'purchase_refund_recovery_transfer'>, // Filter by transaction_type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 */
final class GiftCardTransactions extends \Flint\Core\Service
{
    /**
     * List gift card transactions
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\GiftCardTransaction>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/gift-card-transactions', [], $params, null);
    }
}
