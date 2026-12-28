<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   customer_id?: string, // Exact, case-sensitive filter on the customer stored on the gift card. An unknown customer returns an empty page.
 *   external_reference_id?: string, // Exact, case-sensitive filter.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   last4?: string, // Filter by the last four characters of the gift card code. Supply exactly four ASCII letters or digits. Matching ignores case. Flint returns all cards that match the literal suffix or the suffix with O mapped to 0 and I and L mapped to 1.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'closed'|'frozen'|'pending'>, // Exact, case-sensitive filter. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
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
 * @phpstan-type InitialGiftCardFunding array{
 *   consideration_money?: Money|null, // What the buyer paid for the value, separate from `value_money`. `null` when no payment amount is recorded.
 *   source: GiftCardFundingSourceExternalPaymentInput|GiftCardFundingSourceFlintPaymentInput|GiftCardFundingSourceImportInput, // Where the value came from, with your reference for it.
 *   source_created_at?: string|\DateTimeInterface, // RFC3339 timestamp.
 *   value_money: Money, // The face value the load adds to the card.
 * }
 * @phpstan-type GiftCardNotificationRecipient array{
 *   email: string, // Email address the notification is sent to. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   message?: string, // Message included in the notification.
 *   name?: string, // Name of the person the notification is addressed to. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   send_at?: string|\DateTimeInterface, // Optional whole-second send time between now and 90 days from now.
 * }
 * @phpstan-type CreateGiftCardRequest array{
 *   code?: string, // Existing gift card code, accepted only with funding.source.funding_source_type import. Must contain 8 to 32 letters and digits after removing spaces and hyphens, and at least 12 when it has only digits. Matching ignores case. A 16-character code in Flint's own alphabet also reads O as 0 and I or L as 1. The supplied code is never returned.
 *   currency: 'USD', // ISO 4217 currency code.
 *   customer_id?: string, // ID of the customer to associate with the card.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   funding?: InitialGiftCardFunding|null, // The card's initial value and where it came from. Omit it to create an unfunded `pending` card.
 *   notification?: GiftCardNotificationRecipient, // Optional recipient notification recorded with issuance. Requires commerce.gift_cards.secrets.write in addition to issuance authority.
 * }
 * @phpstan-type LookupGiftCardRequest array{
 *   code: string, // The gift card's code. Case, spaces and hyphens are ignored.
 * }
 * @phpstan-type UpdateGiftCardRequest array{
 *   customer_id?: string|null, // Omission preserves the association; null clears it.
 *   expected_version?: int, // The gift card version last read. The command changes this card only when its current version matches.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Omission preserves the association; null clears it.
 * }
 * @phpstan-type SignedMoneyRequestInput array{
 *   amount: int, // Signed amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type AdjustGiftCardBalanceRequest array{
 *   amount_money: SignedMoneyRequestInput, // Nonzero USD amount to change the card's value by: positive adds value and negative removes it.
 *   expected_version?: int, // The gift card version last read. The command changes this card only when its current version matches.
 *   reason: 'complimentary'|'balance_accidentally_decreased'|'support_issue'|'suspicious_activity'|'balance_accidentally_increased', // Why you're adjusting the value. A negative amount_money takes suspicious_activity, balance_accidentally_increased, or support_issue; a positive one takes complimentary, balance_accidentally_decreased, or support_issue.
 * }
 * @phpstan-type CashOutGiftCardRequest array{
 *   amount_money: Money, // Amount of cash you paid the buyer outside Flint, taken off the gift card's balance. Above zero, in the card's currency, and not more than the card's unreserved value.
 *   cash_out_reference: string, // Your reference for the cash you paid the buyer outside Flint, such as a receipt number. Required; 1 to 255 characters. The value is preserved exactly as sent.
 *   expected_version?: int, // The gift card version last read. The command changes this card only when its current version matches.
 * }
 * @phpstan-type CloseGiftCardRequest array{
 *   expected_version?: int, // The gift card version last read. The command changes this card only when its current version matches.
 * }
 * @phpstan-type FreezeGiftCardRequest array{
 *   expected_version?: int, // The gift card version last read. The command changes this card only when its current version matches.
 *   reason: 'suspicious_activity'|'customer_request'|'support_issue', // Why the merchant is freezing spending.
 * }
 * @phpstan-type RotateGiftCardCodeRequest array{
 *   expected_version?: int, // The gift card version last read. The command changes this card only when its current version matches.
 *   notification?: GiftCardNotificationRecipient, // Explicitly send or schedule the replacement code through private recipient access. Requires commerce.gift_cards.secrets.write.
 * }
 * @phpstan-type UnfreezeGiftCardRequest array{
 *   expected_version?: int, // The gift card version last read. The command changes this card only when its current version matches.
 * }
 */
final class GiftCards extends \Flint\Core\Service
{
    /**
     * List gift cards
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\GiftCard>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/gift-cards', [], $params, null);
    }

    /**
     * Create a gift card
     *
     * @param CreateGiftCardRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\CreateGiftCardResult
    {
        return $this->api->call('POST /v1/gift-cards', [], $params, $idempotencyKey);
    }

    /**
     * Look up a gift card code
     *
     * @param LookupGiftCardRequest $params
     * @throws \Flint\FlintException
     */
    public function lookup(#[\SensitiveParameter] array $params): \Flint\Model\GiftCard
    {
        return $this->api->call('POST /v1/gift-cards/lookup', [], $params, null);
    }

    /**
     * Get a gift card
     *
     * @throws \Flint\FlintException
     */
    public function get(string $giftCardId): \Flint\Model\GiftCard
    {
        return $this->api->call('GET /v1/gift-cards/{gift_card_id}', [$giftCardId], null, null);
    }

    /**
     * Update a gift card
     *
     * @param UpdateGiftCardRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $giftCardId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\GiftCard
    {
        return $this->api->call('PATCH /v1/gift-cards/{gift_card_id}', [$giftCardId], $params, $idempotencyKey);
    }

    /**
     * Adjust gift card value
     *
     * @param AdjustGiftCardBalanceRequest $params
     * @throws \Flint\FlintException
     */
    public function adjustBalance(string $giftCardId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\AdjustGiftCardBalanceResult
    {
        return $this->api->call('POST /v1/gift-cards/{gift_card_id}/adjust-balance', [$giftCardId], $params, $idempotencyKey);
    }

    /**
     * Record a cash-out
     *
     * @param CashOutGiftCardRequest $params
     * @throws \Flint\FlintException
     */
    public function cashOut(string $giftCardId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\CashOutGiftCardResult
    {
        return $this->api->call('POST /v1/gift-cards/{gift_card_id}/cash-out', [$giftCardId], $params, $idempotencyKey);
    }

    /**
     * Close a gift card
     *
     * @param CloseGiftCardRequest $params
     * @throws \Flint\FlintException
     */
    public function close(string $giftCardId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\GiftCard
    {
        return $this->api->call('POST /v1/gift-cards/{gift_card_id}/close', [$giftCardId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Freeze a gift card
     *
     * @param FreezeGiftCardRequest $params
     * @throws \Flint\FlintException
     */
    public function freeze(string $giftCardId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\GiftCard
    {
        return $this->api->call('POST /v1/gift-cards/{gift_card_id}/freeze', [$giftCardId], $params, $idempotencyKey);
    }

    /**
     * Replace a gift card code
     *
     * @param RotateGiftCardCodeRequest $params
     * @throws \Flint\FlintException
     */
    public function rotateCode(string $giftCardId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\RotateGiftCardCodeResult
    {
        return $this->api->call('POST /v1/gift-cards/{gift_card_id}/rotate-code', [$giftCardId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Unfreeze a gift card
     *
     * @param UnfreezeGiftCardRequest $params
     * @throws \Flint\FlintException
     */
    public function unfreeze(string $giftCardId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\GiftCard
    {
        return $this->api->call('POST /v1/gift-cards/{gift_card_id}/unfreeze', [$giftCardId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
