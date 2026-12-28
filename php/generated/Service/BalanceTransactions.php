<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   currency?: string, // Optional 3-letter currency filter.
 *   payout_id?: string, // Lists the balance transactions this payout carried, newest first. Their `net_money` sums to the payout's `amount_money`. Works in any payout status once the payout's contents are prepared, usually minutes after it is created. Returns `503 SERVICE_UNAVAILABLE` with `Retry-After` while Flint prepares the contents. Returns `409 ACTION_NOT_ALLOWED` with `reason: payout_contents_need_review` if a paid or reconciled payout is still missing its contents one day after expected arrival, or one day after creation if the arrival date is unknown. For a payout that doesn't list its contents, such as a manual payout, the reason is `not_itemized`.
 *   order_id?: string, // Exact-match filter on `order_id`.
 *   expand?: list<'order'>, // Include related objects in the response. Supported expansions: order. Each expansion resolves with one batched lookup per page. Expansion requires money_movement.balance_transactions.read plus commerce.orders.read. Limits: at most 10 unique expand paths per request.
 *   type?: list<'inbound_payout'|'inbound_payout_failure'|'payment'|'refund'|'dispute'|'dispute_reversal'|'return'|'recovery'|'payout'|'payout_failure'|'payout_cancellation'|'payout_reversal'|'payout_advance'|'payout_advance_funding'|'reserve_hold'|'reserve_release'|'adjustment'|'merchant_billing_collection'|'merchant_billing_collection_reversal'|'platform_fee_refund'|'platform_fee_payout'|'platform_fee_payout_reversal'|'payment_split'|'payment_split_reversal'|'payment_split_reinstatement'|'payment_split_failure'|'seller_shortfall_coverage'|'seller_shortfall_coverage_reversal'|'other'>, // Optional balance transaction type filter. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   related_resource_type?: list<'payment_intent'|'refund'|'dispute'|'payout'|'payout_destination'|'merchant_billing_invoice'|'platform_fee_payout'|'payment_split'>, // Filter by related_resource.resource_type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   related_resource_id?: string, // Filter by related_resource.resource_id.
 *   status?: list<'pending'|'available'>, // Optional balance transaction status filter. Without it, the list returns transactions in every status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   occurred_after?: string|\DateTimeInterface, // Inclusive lower bound on occurred_at.
 *   occurred_before?: string|\DateTimeInterface, // Exclusive upper bound on occurred_at.
 *   available_after?: string|\DateTimeInterface, // Inclusive lower bound on available_at.
 *   available_before?: string|\DateTimeInterface, // Exclusive upper bound on available_at.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'order'>, // Include related objects in the response. Supported expansions: order. Expansion requires money_movement.balance_transactions.read plus commerce.orders.read. Limits: at most 10 unique expand paths per request.
 * }
 */
final class BalanceTransactions extends \Flint\Core\Service
{
    /**
     * List balance transactions
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\BalanceTransaction>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/balance-transactions', [], $params, null);
    }

    /**
     * Get a balance transaction
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $balanceTransactionId, #[\SensitiveParameter] array $params = []): \Flint\Model\BalanceTransaction
    {
        return $this->api->call('GET /v1/balance-transactions/{balance_transaction_id}', [$balanceTransactionId], $params, null);
    }
}
