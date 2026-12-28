<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   payment_intent_id?: string, // Optional Flint payment intent ID filter.
 *   order_id?: string, // Optional Flint order ID filter.
 *   customer_id?: string, // Optional Flint customer ID filter.
 *   status?: list<'inquiry_needs_response'|'inquiry_under_review'|'inquiry_closed'|'needs_response'|'under_review'|'won'|'lost'|'prevented'|'other'>, // Optional dispute status filter. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   reason?: list<'fraudulent'|'unrecognized'|'duplicate'|'product_not_received'|'product_not_as_described'|'refund_not_processed'|'subscription_canceled'|'noncompliant'|'insufficient_funds'|'debit_not_authorized'|'bank_account_not_found'|'other'>, // Optional normalized dispute reason filter. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   case_type?: list<'inquiry'|'chargeback'|'compliance'|'resolution'|'block'|'other'|'bank_return'>, // Optional dispute case type filter. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   is_action_required?: bool, // Filter by whether a merchant response is needed now. True includes disputes that need a response and whose response window is open. This includes disputes the merchant must respond to in the payment provider's dashboard. False includes the remaining disputes.
 *   sort_by?: 'created_at'|'evidence_due_at'|'amount_money', // Field to sort by. Defaults to created_at; ties are broken by dispute_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   evidence_due_after?: string|\DateTimeInterface, // Inclusive lower bound on evidence_due_at.
 *   evidence_due_before?: string|\DateTimeInterface, // Exclusive upper bound on evidence_due_at.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   expand?: list<'customer'|'order'|'payment_intent'>, // Include related objects in the response. Supported expansions: customer, order, payment_intent. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'customer'|'order'|'payment_intent'>, // Include related objects in the response. Supported expansions: customer, order, payment_intent. Expansion requires payments.disputes.read plus the read scope for each expanded resource. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type SimulateDisputeRequest array{
 *   outcome: 'won'|'lost'|'inquiry_closed'|'escalated', // The ruling to simulate. `won` and `lost` decide a chargeback; `inquiry_closed` and `escalated` decide an inquiry.
 * }
 */
final class Disputes extends \Flint\Core\Service
{
    /**
     * List disputes
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Dispute>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/disputes', [], $params, null);
    }

    /**
     * Get a dispute
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $disputeId, #[\SensitiveParameter] array $params = []): \Flint\Model\Dispute
    {
        return $this->api->call('GET /v1/disputes/{dispute_id}', [$disputeId], $params, null);
    }

    /**
     * Accept a dispute
     *
     * @throws \Flint\FlintException
     */
    public function accept(string $disputeId, ?string $idempotencyKey = null): \Flint\Model\Dispute
    {
        return $this->api->call('POST /v1/disputes/{dispute_id}/accept', [$disputeId], null, $idempotencyKey);
    }

    /**
     * Create a dispute response session
     *
     * @throws \Flint\FlintException
     */
    public function createResponseSession(string $disputeId, ?string $idempotencyKey = null): \Flint\Model\DisputeResponseSession
    {
        return $this->api->call('POST /v1/disputes/{dispute_id}/response-sessions', [$disputeId], null, $idempotencyKey);
    }

    /**
     * Simulate a dispute outcome
     *
     * @param SimulateDisputeRequest $params
     * @throws \Flint\FlintException
     */
    public function simulate(string $disputeId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Dispute
    {
        return $this->api->call('POST /v1/disputes/{dispute_id}/simulate', [$disputeId], $params, $idempotencyKey);
    }
}
