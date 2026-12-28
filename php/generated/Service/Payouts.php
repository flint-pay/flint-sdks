<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   idempotency_key?: string, // Filter by the original Idempotency-Key within the authenticated merchant and environment. Matching is exact and case-sensitive. Returns current authorized payouts, not the recorded response. Partner app installs cannot create payouts. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   currency?: string, // Optional 3-letter currency filter. Amount bounds require currency.
 *   expand?: list<'original_payout'|'payout_destination'|'reversed_by_payout'>, // Include related objects in the response. Supported expansions: original_payout, payout_destination, reversed_by_payout. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 *   method?: list<'standard'|'instant'|'other'>, // Filter recorded payouts by method. Flint sends only standard payouts. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   direction?: list<'outbound'|'inbound'>, // Filter by money movement direction. Omit it to list both directions. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   balance_source_type?: list<'card'|'bank_account'>, // Optional Flint balance source type filter. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   payout_destination_id?: string, // Optional payout destination ID filter.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   query?: string, // Search across payout ID, external reference ID, description, statement descriptor, and bank trace number (trace_id.value). Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as po_01.
 *   min_amount?: int, // Inclusive lower bound on amount_money.amount. Requires currency.
 *   max_amount?: int, // Inclusive upper bound on amount_money.amount. Requires currency.
 *   status?: list<'pending'|'in_transit'|'succeeded'|'failed'|'canceled'>, // Optional payout status filter. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   arrival_date_from?: string, // Inclusive lower bound on arrival_date at midnight UTC. Use YYYY-MM-DD.
 *   arrival_date_to?: string, // Exclusive upper bound on arrival_date at midnight UTC. Use YYYY-MM-DD.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreatePayoutRequest array{
 *   amount_money: Money, // Amount to send, above zero. It can't exceed what one balance source has in available_by_source_type.
 *   balance_source_type?: 'card'|'bank_account', // Balance source this payout draws from. Flint chooses the source when omitted.
 *   description?: string, // Your description of the payout, returned on the payout.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   method?: 'standard', // Only `standard`. Flint doesn't offer instant payouts.
 *   payout_destination_id?: string, // Destination to pay. It must be active and in the payout's currency. Omit it to pay the currency's default destination.
 *   statement_descriptor?: string, // Text shown on your bank statement for this deposit, 22 characters or fewer.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'original_payout'|'payout_destination'|'reversed_by_payout'>, // Include related objects in the response. Supported expansions: original_payout, payout_destination, reversed_by_payout. Expansion requires money_movement.payouts.read plus the read scope for each expanded resource. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type CancelPayoutRequest array{
 * }
 */
final class Payouts extends \Flint\Core\Service
{
    /**
     * List payouts
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Payout>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/payouts', [], $params, null);
    }

    /**
     * Create a payout
     *
     * @param CreatePayoutRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\Payout
    {
        return $this->api->call('POST /v1/payouts', [], $params, $idempotencyKey);
    }

    /**
     * Get a payout
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $payoutId, #[\SensitiveParameter] array $params = []): \Flint\Model\Payout
    {
        return $this->api->call('GET /v1/payouts/{payout_id}', [$payoutId], $params, null);
    }

    /**
     * Cancel a payout
     *
     * @param CancelPayoutRequest $params
     * @throws \Flint\FlintException
     */
    public function cancel(string $payoutId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Payout
    {
        return $this->api->call('POST /v1/payouts/{payout_id}/cancel', [$payoutId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
