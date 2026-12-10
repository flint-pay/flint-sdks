<?php
declare(strict_types=1);
namespace Flint;
/**
 * @internal
 *
 * @property-read string $import_id
 * @property-read int $page_size
 * @property-read string $page_token
 * @property-read list<string>|string $status
 * @property-read list<string>|string $outcome
 * @property-read list<string>|string $removal_status
 * @property-read string $key
 * Presence-aware input; omitted fields throw when accessed. */
final class ImportsListEntriesInput extends Model {
    /** @param array{'import_id': string, 'page_size'?: int, 'page_token'?: string, 'status'?: list<string>|string, 'outcome'?: list<string>|string, 'removal_status'?: list<string>|string, 'key'?: string, 'Flint-Merchant-Id'?: string, 'Flint-Mode'?: string, 'Flint-Sandbox-Id'?: string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ImportsListEntriesInput')); }
    /** Flint import ID. Must be a valid ID with prefix imp_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. Example: "imp_01KEZF7C001SNC628JC5FXZ3KT".
     * @return string
     * @throws SdkError When import_id is omitted; use hasImportId() or valueOrDefault().
     */
    public function getImportId(): string { return $this->get('import_id'); }
    public function hasImportId(): bool { return $this->has('import_id'); }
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
    /** Return entries in any of these statuses. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed. [] enum: "pending", "succeeded", "failed", "canceled". Value enum: "pending", "succeeded", "failed", "canceled". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "pending", "succeeded", "failed", "canceled". anyOf[1][] (Value): string.  Value enum: "pending", "succeeded", "failed", "canceled". anyOf[2] (Value): string.  Value enum: "pending", "succeeded", "failed", "canceled".
     * @return list<string>|string
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): mixed { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** Return entries with any of these outcomes. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed. [] enum: "created", "existing". Value enum: "created", "existing". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "created", "existing". anyOf[1][] (Value): string.  Value enum: "created", "existing". anyOf[2] (Value): string.  Value enum: "created", "existing".
     * @return list<string>|string
     * @throws SdkError When outcome is omitted; use hasOutcome() or valueOrDefault().
     */
    public function getOutcome(): mixed { return $this->get('outcome'); }
    public function hasOutcome(): bool { return $this->has('outcome'); }
    /** Return entries with any of these removal results. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed. [] enum: "removed", "kept". Value enum: "removed", "kept". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "removed", "kept". anyOf[1][] (Value): string.  Value enum: "removed", "kept". anyOf[2] (Value): string.  Value enum: "removed", "kept".
     * @return list<string>|string
     * @throws SdkError When removal_status is omitted; use hasRemovalStatus() or valueOrDefault().
     */
    public function getRemovalStatus(): mixed { return $this->get('removal_status'); }
    public function hasRemovalStatus(): bool { return $this->has('removal_status'); }
    /** Match the source key byte for byte. minLength: 1. maxLength: 255.
     * @return string
     * @throws SdkError When key is omitted; use hasKey() or valueOrDefault().
     */
    public function getKey(): string { return $this->get('key'); }
    public function hasKey(): bool { return $this->has('key'); }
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
