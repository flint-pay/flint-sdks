<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   acceptance_status?: list<'accepted'|'rejected'|'review_required'>, // Filter by acceptance status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   inspected_after?: string|\DateTimeInterface, // Inclusive lower bound on inspected_at.
 *   inspected_before?: string|\DateTimeInterface, // Exclusive upper bound on inspected_at.
 *   inspection_location_id?: string, // Filter by inspection location id.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   query?: string, // Search by return inspection ID or external reference ID.
 *   return_id?: string, // Filter by return id.
 *   return_line_item_id?: string, // Filter by return line item id.
 *   return_receipt_id?: string, // Filter by return receipt id.
 *   source_system_type?: list<'manual'|'pos'|'wms'|'erp'|'other'|'flint'>, // Filter by source system type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   status?: list<'current'|'superseded'>, // Filter by status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 * }
 * @phpstan-type ReturnInspectionLineItemInput array{
 *   acceptance_status: 'accepted'|'rejected'|'review_required', // Whether the inspected units were accepted, rejected, or need a merchant's decision.
 *   condition: 'new'|'unopened'|'opened'|'used'|'damaged'|'defective'|'incomplete'|'undetermined', // `undetermined`: The item's condition could not be assessed.
 *   finding_codes?: list<'matches_expected_item'|'wrong_item'|'damaged'|'defective'|'used'|'missing_parts'|'empty_package'|'counterfeit_suspected'|'other'>, // What the inspection found. Up to 50 values, none repeated.
 *   internal_note?: string, // Note for your own team about this line. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   return_line_item_id?: string, // ID of the Return line to verify the receipt line against. Send with `verification_reason`.
 *   return_receipt_line_item_id: string, // ID of the receipt line inspected.
 *   verification_reason?: 'order_match_confirmed'|'sku_match_confirmed'|'inspection_confirmed'|'merchant_review'|'other', // Why the receipt line was verified against the Return line. Required when you send `return_line_item_id`.
 *   verification_reason_message?: string, // Detail about `verification_reason`. Send only with `return_line_item_id` and `verification_reason`.
 * }
 * @phpstan-type ReturnSourceSystemInput array{
 *   external_source_id?: string, // Your source system's identifier. Required when source_system_type is pos, wms, erp, or other; not allowed when source_system_type is manual. Don't put secrets in this field.
 *   source_system_type: 'manual'|'pos'|'wms'|'erp'|'other', // Source of the event: manual for a manual entry, pos for a point of sale, wms for a warehouse management system, erp for an enterprise resource planning system, or other for another external system. Flint-authored events use flint in responses.
 * }
 * @phpstan-type CreateReturnInspectionRequest array{
 *   correction_reason?: 'entry_error'|'duplicate_observation'|'source_correction'|'reconciliation_correction'|'other', // Why this observation replaces an earlier one. Send with `supersedes_return_receipt_id` or `supersedes_return_inspection_id`.
 *   correction_reason_message?: string, // Detail about `correction_reason`.
 *   external_actor_id?: string, // Your identifier for the actor who recorded the event. Don't put secrets in this field.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   inspected_at: string|\DateTimeInterface, // When the event occurred, at most 5 minutes in the future.
 *   inspection_location_id: string, // Location where the returned merchandise was inspected. Must match the receipt receiving_location_id.
 *   line_items: list<ReturnInspectionLineItemInput>, // The lines recorded.
 *   return_id: string, // ID of the Return the goods belong to.
 *   return_receipt_id: string, // ID of the receipt being inspected.
 *   source_system?: ReturnSourceSystemInput, // System that recorded the observation. `null` when no source system was recorded.
 *   supersedes_return_inspection_id?: string, // ID of the inspection this one corrects. Refused when a disposition already uses that inspection, when it accepts a rejected unit while a confirmed `no_monetary_action` waits on the line, or when it lowers the line's accepted quantity after one completed.
 * }
 * @phpstan-type DecideReturnInspectionLineItemRequest array{
 *   acceptance_decision_reason: 'inspection_result'|'return_policy'|'manual_review'|'other', // Why the units were accepted or rejected after review.
 *   acceptance_decision_reason_message?: string, // Detail about `acceptance_decision_reason`.
 *   acceptance_status: 'accepted'|'rejected', // Whether the inspected units were accepted, rejected, or need a merchant's decision.
 *   expected_version?: int, // Optional version of the return inspection. A stale value returns VERSION_CONFLICT with the inspection ID and its current version.
 * }
 */
final class ReturnInspections extends \Flint\Core\Service
{
    /**
     * List return inspections
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\ReturnInspection>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/return-inspections', [], $params, null);
    }

    /**
     * Create return inspection
     *
     * @param CreateReturnInspectionRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\ReturnInspection
    {
        return $this->api->call('POST /v1/return-inspections', [], $params, $idempotencyKey);
    }

    /**
     * Get return inspection
     *
     * @throws \Flint\FlintException
     */
    public function get(string $returnInspectionId): \Flint\Model\ReturnInspection
    {
        return $this->api->call('GET /v1/return-inspections/{return_inspection_id}', [$returnInspectionId], null, null);
    }

    /**
     * Decide return inspection line item
     *
     * @param DecideReturnInspectionLineItemRequest $params
     * @throws \Flint\FlintException
     */
    public function decideLineItem(string $returnInspectionId, string $returnInspectionLineItemId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnInspection
    {
        return $this->api->call('POST /v1/return-inspections/{return_inspection_id}/line-items/{return_inspection_line_item_id}/decide', [$returnInspectionId, $returnInspectionLineItemId], $params, $idempotencyKey);
    }
}
