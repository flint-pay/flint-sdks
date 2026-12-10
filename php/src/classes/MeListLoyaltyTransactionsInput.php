<?php
declare(strict_types=1);
namespace Flint;
/**
 * @internal
 *
 * @property-read int $page_size
 * @property-read string $page_token
 * @property-read string $loyalty_account_id
 * @property-read string $order_id
 * @property-read list<string>|string $transaction_type
 * @property-read list<string>|string $origin
 * @property-read string|\DateTimeInterface $created_after
 * @property-read string|\DateTimeInterface $created_before
 * Presence-aware input; omitted fields throw when accessed. */
final class MeListLoyaltyTransactionsInput extends Model {
    /** @param array{'page_size'?: int, 'page_token'?: string, 'loyalty_account_id'?: string, 'order_id'?: string, 'transaction_type'?: list<string>|string, 'origin'?: list<string>|string, 'created_after'?: string|\DateTimeInterface, 'created_before'?: string|\DateTimeInterface}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('MeListLoyaltyTransactionsInput')); }
    /** Maximum number of results to return, from 1 to 100. Defaults to 20. minimum: 1. maximum: 100. Default: 20.
     * @return int
     * @throws SdkError When page_size is omitted; use hasPageSize() or valueOrDefault().
     */
    public function getPageSize(): int { return $this->get('page_size'); }
    public function hasPageSize(): bool { return $this->has('page_size'); }
    /** Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
     * @return string
     * @throws SdkError When page_token is omitted; use hasPageToken() or valueOrDefault().
     */
    public function getPageToken(): string { return $this->get('page_token'); }
    public function hasPageToken(): bool { return $this->has('page_token'); }
    /** Exact loyalty account ID. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lya_01KEZF7C00RBTT7GJAWBT2GDH2".
     * @return string
     * @throws SdkError When loyalty_account_id is omitted; use hasLoyaltyAccountId() or valueOrDefault().
     */
    public function getLoyaltyAccountId(): string { return $this->get('loyalty_account_id'); }
    public function hasLoyaltyAccountId(): bool { return $this->has('loyalty_account_id'); }
    /** Exact order ID. pattern: ^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * @return string
     * @throws SdkError When order_id is omitted; use hasOrderId() or valueOrDefault().
     */
    public function getOrderId(): string { return $this->get('order_id'); }
    public function hasOrderId(): bool { return $this->has('order_id'); }
    /** Match any supplied transaction type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed. [] enum: "earn", "earn_reversal", "redeem", "redeem_reversal", "adjustment", "forfeiture". Value enum: "earn", "earn_reversal", "redeem", "redeem_reversal", "adjustment", "forfeiture". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "earn", "earn_reversal", "redeem", "redeem_reversal", "adjustment", "forfeiture". anyOf[1][] (Value): string.  Value enum: "earn", "earn_reversal", "redeem", "redeem_reversal", "adjustment", "forfeiture". anyOf[2] (Value): string.  Value enum: "earn", "earn_reversal", "redeem", "redeem_reversal", "adjustment", "forfeiture".
     * @return list<string>|string
     * @throws SdkError When transaction_type is omitted; use hasTransactionType() or valueOrDefault().
     */
    public function getTransactionType(): mixed { return $this->get('transaction_type'); }
    public function hasTransactionType(): bool { return $this->has('transaction_type'); }
    /** Match any supplied transaction origin. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed. [] enum: "program", "api". Value enum: "program", "api". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "program", "api". anyOf[1][] (Value): string.  Value enum: "program", "api". anyOf[2] (Value): string.  Value enum: "program", "api".
     * @return list<string>|string
     * @throws SdkError When origin is omitted; use hasOrigin() or valueOrDefault().
     */
    public function getOrigin(): mixed { return $this->get('origin'); }
    public function hasOrigin(): bool { return $this->has('origin'); }
    /** Inclusive lower bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When created_after is omitted; use hasCreatedAfter() or valueOrDefault().
     */
    public function getCreatedAfter(): string|\DateTimeInterface { return $this->get('created_after'); }
    public function hasCreatedAfter(): bool { return $this->has('created_after'); }
    /** Exclusive upper bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When created_before is omitted; use hasCreatedBefore() or valueOrDefault().
     */
    public function getCreatedBefore(): string|\DateTimeInterface { return $this->get('created_before'); }
    public function hasCreatedBefore(): bool { return $this->has('created_before'); }
}
