<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   status?: list<'open'|'resolving'|'closed'>, // Filter by review status. Repeat or comma-separate values. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   risk_level?: list<'normal'|'elevated'|'highest'|'not_assessed'>, // Filter by immutable review risk level. Repeat or comma-separate values. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   payment_flow?: list<'checkout'|'payment_link'|'shop'|'invoice'|'subscription_initial'|'subscription_renewal'|'virtual_terminal'|'api'>, // Filter by immutable payment flow. Repeat or comma-separate values. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   payment_intent_id?: string, // Filter by Flint payment intent ID.
 *   order_id?: string, // Filter by Flint order ID.
 *   customer_id?: string, // Filter by Flint customer ID.
 *   opened_after?: string|\DateTimeInterface, // Inclusive lower bound on opened_at.
 *   opened_before?: string|\DateTimeInterface, // Exclusive upper bound on opened_at.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   expand?: list<'customer'|'order'|'payment_intent'>, // Include related objects in the response. Supported expansions: customer, order, payment_intent. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'customer'|'order'|'payment_intent'>, // Include related objects in the response. Supported expansions: customer, order, payment_intent. Expansion requires risk.read plus the read scope for each expanded resource. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type DeclinePaymentReviewRequest array{
 *   add_to_block_lists?: bool, // Add the payment's card fingerprint, email and IP address to Flint's default block lists, so later payments with any of them are blocked. Values the payment didn't have are skipped. Defaults to false.
 * }
 */
final class PaymentReviews extends \Flint\Core\Service
{
    /**
     * List payment reviews
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\PaymentReview>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/payment-reviews', [], $params, null);
    }

    /**
     * Get a payment review
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $paymentReviewId, #[\SensitiveParameter] array $params = []): \Flint\Model\PaymentReview
    {
        return $this->api->call('GET /v1/payment-reviews/{payment_review_id}', [$paymentReviewId], $params, null);
    }

    /**
     * Approve a payment review
     *
     * @throws \Flint\FlintException
     */
    public function approve(string $paymentReviewId, ?string $idempotencyKey = null): \Flint\Model\PaymentReview
    {
        return $this->api->call('POST /v1/payment-reviews/{payment_review_id}/approve', [$paymentReviewId], null, $idempotencyKey);
    }

    /**
     * Decline a payment review
     *
     * @param DeclinePaymentReviewRequest $params
     * @throws \Flint\FlintException
     */
    public function decline(string $paymentReviewId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\PaymentReview
    {
        return $this->api->call('POST /v1/payment-reviews/{payment_review_id}/decline', [$paymentReviewId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
