<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   gift_card_id?: string, // Exact, case-sensitive filter.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   order_id?: string, // Exact, case-sensitive filter.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   sale_reference?: string, // Exact, case-sensitive filter on your reference for the sale. Matches only external redemptions.
 *   source_type?: list<'external'|'flint_order'>, // Exact, case-sensitive filter. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   status?: list<'canceled'|'expired'|'reserved'|'succeeded'>, // Exact, case-sensitive filter. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type CreateGiftCardRedemptionRequestAutomatic array{
 *   amount_money: Money, // The amount to redeem from the card.
 *   capture_mode: 'automatic', // Whether the redemption spends the value now or reserves it to capture later.
 *   expected_gift_card_version?: int, // The gift card version last read. The command changes this card only when its current version matches.
 *   expires_at?: string|\DateTimeInterface, // RFC3339 timestamp.
 *   gift_card_id: string, // ID of the gift card the value is spent from.
 *   sale_reference: string, // Your reference for the sale the redemption pays for. Required; 1 to 255 characters. The value is preserved exactly as sent.
 * }
 * @phpstan-type CreateGiftCardRedemptionRequestManual array{
 *   amount_money: Money, // The amount to redeem from the card.
 *   capture_mode: 'manual', // Whether the redemption spends the value now or reserves it to capture later.
 *   expected_gift_card_version?: int, // The gift card version last read. The command changes this card only when its current version matches.
 *   expires_at?: string|\DateTimeInterface, // RFC3339 timestamp.
 *   gift_card_id: string, // ID of the gift card the value is spent from.
 *   sale_reference: string, // Your reference for the sale the redemption pays for. Required; 1 to 255 characters. The value is preserved exactly as sent.
 * }
 * @phpstan-type CreateGiftCardRedemptionRequest CreateGiftCardRedemptionRequestAutomatic|CreateGiftCardRedemptionRequestManual
 * @phpstan-type GiftCardVersionRequest array{
 *   expected_version?: int, // The redemption version last read. Capture or cancel changes the redemption only when its current version matches.
 * }
 */
final class GiftCardRedemptions extends \Flint\Core\Service
{
    /**
     * List gift card redemptions
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\GiftCardRedemption>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/gift-card-redemptions', [], $params, null);
    }

    /**
     * Redeem gift card value
     *
     * @param CreateGiftCardRedemptionRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\GiftCardRedemptionResult
    {
        return $this->api->call('POST /v1/gift-card-redemptions', [], $params, $idempotencyKey);
    }

    /**
     * Get a gift card redemption
     *
     * @throws \Flint\FlintException
     */
    public function get(string $giftCardRedemptionId): \Flint\Model\GiftCardRedemption
    {
        return $this->api->call('GET /v1/gift-card-redemptions/{gift_card_redemption_id}', [$giftCardRedemptionId], null, null);
    }

    /**
     * Cancel a gift card reservation
     *
     * @param GiftCardVersionRequest $params
     * @throws \Flint\FlintException
     */
    public function cancel(string $giftCardRedemptionId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\GiftCardRedemptionResult
    {
        return $this->api->call('POST /v1/gift-card-redemptions/{gift_card_redemption_id}/cancel', [$giftCardRedemptionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Capture a gift card reservation
     *
     * @param GiftCardVersionRequest $params
     * @throws \Flint\FlintException
     */
    public function capture(string $giftCardRedemptionId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\GiftCardRedemptionResult
    {
        return $this->api->call('POST /v1/gift-card-redemptions/{gift_card_redemption_id}/capture', [$giftCardRedemptionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
