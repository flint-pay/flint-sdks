<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   dispute_id?: string, // Exact, case-sensitive filter.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type CreateGiftCardFundingDispositionRequest array{
 *   disposition?: 'honor_value', // What the merchant decided about the card's value after the funding payment lost a dispute.
 *   dispute_id: string, // The lost dispute on the payment that funded the gift card value.
 *   reason_message: string, // Your reason for honoring the gift card value despite the confirmed funding loss.
 * }
 */
final class GiftCardFundingDispositions extends \Flint\Core\Service
{
    /**
     * List gift card funding dispositions
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\GiftCardFundingDisposition>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/gift-card-funding-dispositions', [], $params, null);
    }

    /**
     * Create a gift card funding disposition
     *
     * @param CreateGiftCardFundingDispositionRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\GiftCardFundingDisposition
    {
        return $this->api->call('POST /v1/gift-card-funding-dispositions', [], $params, $idempotencyKey);
    }

    /**
     * Get a gift card funding disposition
     *
     * @throws \Flint\FlintException
     */
    public function get(string $giftCardFundingDispositionId): \Flint\Model\GiftCardFundingDisposition
    {
        return $this->api->call('GET /v1/gift-card-funding-dispositions/{gift_card_funding_disposition_id}', [$giftCardFundingDispositionId], null, null);
    }
}
