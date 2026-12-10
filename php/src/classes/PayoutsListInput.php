<?php
declare(strict_types=1);
namespace Flint;
/**
 * @internal
 *
 * @property-read string $idempotency_key
 * @property-read string $currency
 * @property-read list<string>|string $expand
 * @property-read list<string>|string $method
 * @property-read list<string>|string $direction
 * @property-read list<string>|string $balance_source_type
 * @property-read string $payout_destination_id
 * @property-read string $external_reference_id
 * @property-read string $query
 * @property-read int $min_amount
 * @property-read int $max_amount
 * @property-read list<string>|string $status
 * @property-read string|\DateTimeInterface $created_after
 * @property-read string|\DateTimeInterface $created_before
 * @property-read string $arrival_date_from
 * @property-read string $arrival_date_to
 * @property-read int $page_size
 * @property-read string $page_token
 * Presence-aware input; omitted fields throw when accessed. */
final class PayoutsListInput extends Model {
    /** @param array{'idempotency_key'?: string, 'currency'?: string, 'expand'?: list<string>|string, 'method'?: list<string>|string, 'direction'?: list<string>|string, 'balance_source_type'?: list<string>|string, 'payout_destination_id'?: string, 'external_reference_id'?: string, 'query'?: string, 'min_amount'?: int, 'max_amount'?: int, 'status'?: list<string>|string, 'created_after'?: string|\DateTimeInterface, 'created_before'?: string|\DateTimeInterface, 'arrival_date_from'?: string, 'arrival_date_to'?: string, 'page_size'?: int, 'page_token'?: string, 'Flint-Merchant-Id'?: string, 'Flint-Mode'?: string, 'Flint-Sandbox-Id'?: string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PayoutsListInput')); }
    /** Filter by the original Idempotency-Key within the authenticated merchant and environment. Matching is exact and case-sensitive. Returns current authorized payouts, not the recorded response. Partner app installs cannot create payouts. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. minLength: 1. maxLength: 255. pattern: ^[^\x00\r\n]*[^\x00\t\n\v\f\r ][^\x00\r\n]*$.
     * @return string
     * @throws SdkError When idempotency_key is omitted; use hasIdempotencyKey() or valueOrDefault().
     */
    public function getIdempotencyKey(): string { return $this->get('idempotency_key'); }
    public function hasIdempotencyKey(): bool { return $this->has('idempotency_key'); }
    /** ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     * @return string
     * @throws SdkError When currency is omitted; use hasCurrency() or valueOrDefault().
     */
    public function getCurrency(): string { return $this->get('currency'); }
    public function hasCurrency(): bool { return $this->has('currency'); }
    /** Include related objects in the response. Supported expansions: original_payout, payout_destination, reversed_by_payout. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request. [] enum: "original_payout", "payout_destination", "reversed_by_payout". Value enum: "original_payout", "payout_destination", "reversed_by_payout". anyOf[1] (Value): Array of string.  [] enum: "original_payout", "payout_destination", "reversed_by_payout". anyOf[1][] (Value): string.  Value enum: "original_payout", "payout_destination", "reversed_by_payout". anyOf[2] (Value): string.  Value enum: "original_payout", "payout_destination", "reversed_by_payout".
     * @return list<string>|string
     * @throws SdkError When expand is omitted; use hasExpand() or valueOrDefault().
     */
    public function getExpand(): mixed { return $this->get('expand'); }
    public function hasExpand(): bool { return $this->has('expand'); }
    /** Filter recorded payouts by method. Flint sends only standard payouts. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed. [] enum: "standard", "instant", "other". Value enum: "standard", "instant", "other". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "standard", "instant", "other". anyOf[1][] (Value): string.  Value enum: "standard", "instant", "other". anyOf[2] (Value): string.  Value enum: "standard", "instant", "other".
     * @return list<string>|string
     * @throws SdkError When method is omitted; use hasMethod() or valueOrDefault().
     */
    public function getMethod(): mixed { return $this->get('method'); }
    public function hasMethod(): bool { return $this->has('method'); }
    /** Filter by money movement direction. Omit it to list both directions. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed. [] enum: "outbound", "inbound". Value enum: "outbound", "inbound". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "outbound", "inbound". anyOf[1][] (Value): string.  Value enum: "outbound", "inbound". anyOf[2] (Value): string.  Value enum: "outbound", "inbound".
     * @return list<string>|string
     * @throws SdkError When direction is omitted; use hasDirection() or valueOrDefault().
     */
    public function getDirection(): mixed { return $this->get('direction'); }
    public function hasDirection(): bool { return $this->has('direction'); }
    /** Optional Flint balance source type filter. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed. [] enum: "card", "bank_account". Value enum: "card", "bank_account". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "card", "bank_account". anyOf[1][] (Value): string.  Value enum: "card", "bank_account". anyOf[2] (Value): string.  Value enum: "card", "bank_account".
     * @return list<string>|string
     * @throws SdkError When balance_source_type is omitted; use hasBalanceSourceType() or valueOrDefault().
     */
    public function getBalanceSourceType(): mixed { return $this->get('balance_source_type'); }
    public function hasBalanceSourceType(): bool { return $this->has('balance_source_type'); }
    /** Optional payout destination ID filter. pattern: ^pdest_[0-9A-HJKMNP-TV-Z]{26}$. Example: "pdest_01KEZF7C00M55HZDZXZP6YVE6B".
     * @return string
     * @throws SdkError When payout_destination_id is omitted; use hasPayoutDestinationId() or valueOrDefault().
     */
    public function getPayoutDestinationId(): string { return $this->get('payout_destination_id'); }
    public function hasPayoutDestinationId(): bool { return $this->has('payout_destination_id'); }
    /** Exact-match filter on the caller-owned external reference ID. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     * @return string
     * @throws SdkError When external_reference_id is omitted; use hasExternalReferenceId() or valueOrDefault().
     */
    public function getExternalReferenceId(): string { return $this->get('external_reference_id'); }
    public function hasExternalReferenceId(): bool { return $this->has('external_reference_id'); }
    /** Search across payout ID, external reference ID, description, statement descriptor, and bank trace number (trace_id.value). Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as po_01.
     * @return string
     * @throws SdkError When query is omitted; use hasQuery() or valueOrDefault().
     */
    public function getQuery(): string { return $this->get('query'); }
    public function hasQuery(): bool { return $this->has('query'); }
    /** Inclusive lower bound on amount_money.amount. Requires currency. Format: int64. minimum: 1. Example: 500.
     * @return int
     * @throws SdkError When min_amount is omitted; use hasMinAmount() or valueOrDefault().
     */
    public function getMinAmount(): int { return $this->get('min_amount'); }
    public function hasMinAmount(): bool { return $this->has('min_amount'); }
    /** Inclusive upper bound on amount_money.amount. Requires currency. Format: int64. minimum: 1. Example: 500.
     * @return int
     * @throws SdkError When max_amount is omitted; use hasMaxAmount() or valueOrDefault().
     */
    public function getMaxAmount(): int { return $this->get('max_amount'); }
    public function hasMaxAmount(): bool { return $this->has('max_amount'); }
    /** Optional payout status filter. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed. [] enum: "pending", "in_transit", "succeeded", "failed", "canceled". Value enum: "pending", "in_transit", "succeeded", "failed", "canceled". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "pending", "in_transit", "succeeded", "failed", "canceled". anyOf[1][] (Value): string.  Value enum: "pending", "in_transit", "succeeded", "failed", "canceled". anyOf[2] (Value): string.  Value enum: "pending", "in_transit", "succeeded", "failed", "canceled".
     * @return list<string>|string
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): mixed { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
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
    /** Inclusive lower bound on arrival_date at midnight UTC. Use YYYY-MM-DD. Format: date. Example: "2026-08-02".
     * @return string
     * @throws SdkError When arrival_date_from is omitted; use hasArrivalDateFrom() or valueOrDefault().
     */
    public function getArrivalDateFrom(): string { return $this->get('arrival_date_from'); }
    public function hasArrivalDateFrom(): bool { return $this->has('arrival_date_from'); }
    /** Exclusive upper bound on arrival_date at midnight UTC. Use YYYY-MM-DD. Format: date. Example: "2026-08-02".
     * @return string
     * @throws SdkError When arrival_date_to is omitted; use hasArrivalDateTo() or valueOrDefault().
     */
    public function getArrivalDateTo(): string { return $this->get('arrival_date_to'); }
    public function hasArrivalDateTo(): bool { return $this->has('arrival_date_to'); }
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
    /** Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return string
     * @throws SdkError When Flint-Merchant-Id is omitted; use hasFlintMerchantId() or valueOrDefault().
     */
    public function getFlintMerchantId(): string { return $this->get('Flint-Merchant-Id'); }
    public function hasFlintMerchantId(): bool { return $this->has('Flint-Merchant-Id'); }
    /** Mode of the request context, live or test. Optional; it must match the credential's mode. Value enum: "test", "live".
     * @return string
     * @throws SdkError When Flint-Mode is omitted; use hasFlintMode() or valueOrDefault().
     */
    public function getFlintMode(): string { return $this->get('Flint-Mode'); }
    public function hasFlintMode(): bool { return $this->has('Flint-Mode'); }
    /** Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return string
     * @throws SdkError When Flint-Sandbox-Id is omitted; use hasFlintSandboxId() or valueOrDefault().
     */
    public function getFlintSandboxId(): string { return $this->get('Flint-Sandbox-Id'); }
    public function hasFlintSandboxId(): bool { return $this->has('Flint-Sandbox-Id'); }
}
