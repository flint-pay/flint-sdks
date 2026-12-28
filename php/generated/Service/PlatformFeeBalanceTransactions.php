<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   partner_app_id?: string, // Exact match on the partner app.
 *   platform_fee_id?: string, // Exact match on the fee the entry concerns.
 *   platform_fee_payout_id?: string, // Exact match on the payout that carried the entry.
 *   type?: list<'platform_fee'|'reserve_hold'|'reserve_release'|'loss_coverage'|'loss_coverage_reversal'|'platform_fee_refund'|'platform_fee_refund_reversal'|'platform_fee_payout'|'platform_fee_payout_reversal'>, // Types to include. Omit it to list every type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   occurred_after?: string|\DateTimeInterface, // Inclusive lower bound on occurred_at.
 *   occurred_before?: string|\DateTimeInterface, // Exclusive upper bound on occurred_at.
 * }
 */
final class PlatformFeeBalanceTransactions extends \Flint\Core\Service
{
    /**
     * List platform fee balance transactions
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\PlatformFeeBalanceTransaction>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/platform-fee-balance-transactions', [], $params, null);
    }

    /**
     * Get a platform fee balance transaction
     *
     * @throws \Flint\FlintException
     */
    public function get(string $platformFeeBalanceTransactionId): \Flint\Model\PlatformFeeBalanceTransaction
    {
        return $this->api->call('GET /v1/platform-fee-balance-transactions/{platform_fee_balance_transaction_id}', [$platformFeeBalanceTransactionId], null, null);
    }
}
