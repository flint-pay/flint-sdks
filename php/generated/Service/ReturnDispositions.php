<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   disposition_type?: list<'sellable'|'quality_control'|'damaged'|'quarantined'|'repair'|'refurbish'|'liquidate'|'donate'|'discard'|'return_to_buyer'|'lost'>, // Filter by disposition type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   inventory_location_id?: string, // Filter by inventory location id.
 *   occurred_after?: string|\DateTimeInterface, // Inclusive lower bound on occurred_at.
 *   occurred_before?: string|\DateTimeInterface, // Exclusive upper bound on occurred_at.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   query?: string, // Search by return disposition ID or external reference ID.
 *   replaces_return_disposition_id?: string, // Filter by replaces return disposition id.
 *   return_id?: string, // Filter by return id.
 *   return_inspection_line_item_id?: string, // Filter by return inspection line item id.
 *   return_line_item_id?: string, // Filter by return line item id.
 *   return_receipt_line_item_id?: string, // Filter by return receipt line item id.
 *   status?: list<'pending'|'succeeded'|'failed'|'canceled'>, // Filter by status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreateReturnDispositionRequestReceiptLine array{
 *   disposition_type: 'sellable'|'quality_control'|'damaged'|'quarantined'|'repair'|'refurbish'|'liquidate'|'donate'|'discard'|'return_to_buyer'|'lost', // What happens to the received units.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   inventory_location_id?: string, // ID of the Location whose stock the disposition changes. Required for `sellable`, `quality_control`, `damaged`, `quarantined`, and `lost`; rejected for the other types.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   occurred_at: string|\DateTimeInterface, // RFC3339 timestamp.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   reason: 'inspection_result'|'return_policy'|'warehouse_override'|'safety_requirement'|'other', // Why the disposition was made.
 *   reason_message?: string, // Optional detail about `reason`, kept with the record.
 *   replaces_return_disposition_id?: string, // ID of the `failed` or `canceled` disposition this one replaces. It takes over that disposition's unused capacity.
 *   return_id: string, // ID of the Return the disposition belongs to.
 *   return_inspection_line_item_id?: string, // ID of the inspection line the disposition covers. Absent when it covers a receipt line.
 *   return_receipt_line_item_id: string, // ID of the receipt line the disposition covers. Absent when it covers an inspection line.
 * }
 * @phpstan-type CreateReturnDispositionRequestInspectionLine array{
 *   disposition_type: 'sellable'|'quality_control'|'damaged'|'quarantined'|'repair'|'refurbish'|'liquidate'|'donate'|'discard'|'return_to_buyer'|'lost', // What happens to the received units.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   inventory_location_id?: string, // ID of the Location whose stock the disposition changes. Required for `sellable`, `quality_control`, `damaged`, `quarantined`, and `lost`; rejected for the other types.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   occurred_at: string|\DateTimeInterface, // RFC3339 timestamp.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   reason: 'inspection_result'|'return_policy'|'warehouse_override'|'safety_requirement'|'other', // Why the disposition was made.
 *   reason_message?: string, // Optional detail about `reason`, kept with the record.
 *   replaces_return_disposition_id?: string, // ID of the `failed` or `canceled` disposition this one replaces. It takes over that disposition's unused capacity.
 *   return_id: string, // ID of the Return the disposition belongs to.
 *   return_inspection_line_item_id: string, // ID of the inspection line the disposition covers. Absent when it covers a receipt line.
 *   return_receipt_line_item_id?: string, // ID of the receipt line the disposition covers. Absent when it covers an inspection line.
 * }
 * @phpstan-type CreateReturnDispositionRequest CreateReturnDispositionRequestReceiptLine|CreateReturnDispositionRequestInspectionLine
 * @phpstan-type CancelReturnDispositionRequest array{
 *   expected_version?: int, // Optional. The disposition's current version; a stale value returns 409 VERSION_CONFLICT.
 *   reason: 'created_in_error'|'changed_disposition'|'duplicate'|'other', // Why it is being canceled.
 *   reason_message?: string, // Optional detail about `reason`, kept with the record.
 * }
 * @phpstan-type RetryReturnDispositionRequest array{
 *   expected_version?: int, // Optional. The disposition's current version; a stale value returns 409 VERSION_CONFLICT.
 *   reason: 'dependency_recovered'|'mapping_corrected'|'operator_retry'|'other', // Why the disposition is being run again.
 *   reason_message?: string, // Optional detail about `reason`, kept with the record.
 * }
 */
final class ReturnDispositions extends \Flint\Core\Service
{
    /**
     * List return dispositions
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\ReturnDisposition>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/return-dispositions', [], $params, null);
    }

    /**
     * Create return disposition
     *
     * @param CreateReturnDispositionRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\ReturnDisposition
    {
        return $this->api->call('POST /v1/return-dispositions', [], $params, $idempotencyKey);
    }

    /**
     * Get return disposition
     *
     * @throws \Flint\FlintException
     */
    public function get(string $returnDispositionId): \Flint\Model\ReturnDisposition
    {
        return $this->api->call('GET /v1/return-dispositions/{return_disposition_id}', [$returnDispositionId], null, null);
    }

    /**
     * Cancel return disposition
     *
     * @param CancelReturnDispositionRequest $params
     * @throws \Flint\FlintException
     */
    public function cancel(string $returnDispositionId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnDisposition
    {
        return $this->api->call('POST /v1/return-dispositions/{return_disposition_id}/cancel', [$returnDispositionId], $params, $idempotencyKey);
    }

    /**
     * Retry return disposition
     *
     * @param RetryReturnDispositionRequest $params
     * @throws \Flint\FlintException
     */
    public function retry(string $returnDispositionId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnDisposition
    {
        return $this->api->call('POST /v1/return-dispositions/{return_disposition_id}/retry', [$returnDispositionId], $params, $idempotencyKey);
    }
}
