<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   loyalty_account_id?: string, // Exact loyalty account ID.
 *   order_id?: string, // Exact order ID.
 *   transaction_type?: list<'earn'|'earn_reversal'|'redeem'|'redeem_reversal'|'adjustment'|'forfeiture'>, // Match any supplied transaction type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   origin?: list<'program'|'api'>, // Match any supplied transaction origin. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   customer_id?: string, // Exact customer ID.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreateLoyaltyTransactionRequest array{
 *   description?: string|null, // Description shown to the buyer. Flint trims surrounding whitespace. Supply 1 to 255 characters after trimming, or send null to leave the description empty.
 *   loyalty_account_id: string, // The Flint ID of the account.
 *   loyalty_reward_id?: string|null, // Reward ID for a redemption or redemption reversal. Use a reward from the account's program. Omit or send null to leave the posting unlinked.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   order_id?: string|null, // Order ID in this merchant environment. Labels the posting without affecting order earning. Omit or send null to leave the posting unlinked.
 *   points: int, // Positive for earn and redeem_reversal, negative for earn_reversal and redeem, and either sign for adjustment. Zero is invalid.
 *   transaction_type: 'earn'|'earn_reversal'|'redeem'|'redeem_reversal'|'adjustment', // The kind of posting. Forfeiture is recorded by Flint when an account closes.
 * }
 */
final class LoyaltyTransactions extends \Flint\Core\Service
{
    /**
     * List loyalty transactions
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\LoyaltyTransaction>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/loyalty-transactions', [], $params, null);
    }

    /**
     * Post a loyalty transaction
     *
     * @param CreateLoyaltyTransactionRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\LoyaltyTransaction
    {
        return $this->api->call('POST /v1/loyalty-transactions', [], $params, $idempotencyKey);
    }

    /**
     * Get a loyalty transaction
     *
     * @throws \Flint\FlintException
     */
    public function get(string $loyaltyTransactionId): \Flint\Model\LoyaltyTransaction
    {
        return $this->api->call('GET /v1/loyalty-transactions/{loyalty_transaction_id}', [$loyaltyTransactionId], null, null);
    }
}
