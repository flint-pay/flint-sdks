<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   funding_source_type?: list<'adjustment'|'external_payment'|'flint_manual_payment'|'flint_payment'|'gift_card_purchase_refund_recovery'|'gift_card_refund'|'import'|'store_credit'>, // Exact, case-sensitive filter. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   gift_card_id?: string, // Exact, case-sensitive filter.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   order_id?: string, // Exact, case-sensitive filter.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   source_external_reference_id?: string, // Exact, case-sensitive reference for the payment or import record that funded this value.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type GiftCardFundingSourceExternalPaymentInput array{
 *   customer_id: string, // ID of the customer the funding is attributed to. Required for `external_payment` and `flint_manual_payment`; optional for `import`.
 *   external_reference_id: string, // Your reference for the payment or import record that funded this value, such as a POS sale ID. Required; 1 to 255 characters.
 *   funding_source_type: 'external_payment', // Where the value came from.
 *   order_id?: string, // ID of the order that funded the value. Required for `flint_manual_payment` and `store_credit`; not accepted for `external_payment` or `import`.
 *   order_manual_payment_id?: string, // ID of the manual payment on the order that funded the value. Required for `flint_manual_payment`.
 *   payment_intent_id?: string, // The original payment for flint_payment or store_credit value. For standalone paid funding, use a captured payment intent without an order_id. Order-linked payments fund purchased cards or store credit through their order.
 *   refund_id?: string, // Refund that issued this value. Present only when funding_source_type is store_credit.
 * }
 * @phpstan-type GiftCardFundingSourceFlintPaymentInput array{
 *   customer_id?: string, // ID of the customer the funding is attributed to. Required for `external_payment` and `flint_manual_payment`; optional for `import`.
 *   external_reference_id: string, // Your reference for the payment or import record that funded this value, such as a POS sale ID. Required; 1 to 255 characters.
 *   funding_source_type: 'flint_payment', // Where the value came from.
 *   order_id?: string, // ID of the order that funded the value. Required for `flint_manual_payment` and `store_credit`; not accepted for `external_payment` or `import`.
 *   order_manual_payment_id?: string, // ID of the manual payment on the order that funded the value. Required for `flint_manual_payment`.
 *   payment_intent_id: string, // The original payment for flint_payment or store_credit value. For standalone paid funding, use a captured payment intent without an order_id. Order-linked payments fund purchased cards or store credit through their order.
 *   refund_id?: string, // Refund that issued this value. Present only when funding_source_type is store_credit.
 * }
 * @phpstan-type GiftCardFundingSourceImportInput array{
 *   customer_id?: string, // ID of the customer the funding is attributed to. Required for `external_payment` and `flint_manual_payment`; optional for `import`.
 *   external_reference_id: string, // Your reference for the payment or import record that funded this value, such as a POS sale ID. Required; 1 to 255 characters.
 *   funding_source_type: 'import', // Where the value came from.
 *   order_id?: string, // ID of the order that funded the value. Required for `flint_manual_payment` and `store_credit`; not accepted for `external_payment` or `import`.
 *   order_manual_payment_id?: string, // ID of the manual payment on the order that funded the value. Required for `flint_manual_payment`.
 *   payment_intent_id?: string, // The original payment for flint_payment or store_credit value. For standalone paid funding, use a captured payment intent without an order_id. Order-linked payments fund purchased cards or store credit through their order.
 *   refund_id?: string, // Refund that issued this value. Present only when funding_source_type is store_credit.
 * }
 * @phpstan-type CreateGiftCardLoadRequest array{
 *   consideration_money?: Money|null, // What the buyer paid for the value, separate from `value_money`. `null` when no payment amount is recorded.
 *   expected_gift_card_version?: int, // The gift card version last read. The command changes this card only when its current version matches.
 *   gift_card_id: string, // The gift card to load.
 *   source: GiftCardFundingSourceExternalPaymentInput|GiftCardFundingSourceFlintPaymentInput|GiftCardFundingSourceImportInput, // Where the value came from, with your reference for it.
 *   source_created_at?: string|\DateTimeInterface, // RFC3339 timestamp.
 *   value_money: Money, // The face value the load adds to the card.
 * }
 */
final class GiftCardLoads extends \Flint\Core\Service
{
    /**
     * List gift card loads
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\GiftCardLoad>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/gift-card-loads', [], $params, null);
    }

    /**
     * Load a gift card
     *
     * @param CreateGiftCardLoadRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\CreateGiftCardLoadResult
    {
        return $this->api->call('POST /v1/gift-card-loads', [], $params, $idempotencyKey);
    }

    /**
     * Get a gift card load
     *
     * @throws \Flint\FlintException
     */
    public function get(string $giftCardLoadId): \Flint\Model\GiftCardLoad
    {
        return $this->api->call('GET /v1/gift-card-loads/{gift_card_load_id}', [$giftCardLoadId], null, null);
    }
}
