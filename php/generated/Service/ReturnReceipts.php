<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   query?: string, // Search by return receipt ID or external reference ID.
 *   received_after?: string|\DateTimeInterface, // Inclusive lower bound on received_at.
 *   received_before?: string|\DateTimeInterface, // Exclusive upper bound on received_at.
 *   receiving_location_id?: string, // Filter by receiving location id.
 *   return_id?: string, // Filter by return id.
 *   return_line_item_id?: string, // Filter by return line item id.
 *   shipment_id?: string, // Filter by shipment id.
 *   source_system_type?: list<'manual'|'pos'|'wms'|'erp'|'other'|'flint'>, // Filter by source system type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   status?: list<'current'|'superseded'>, // Filter by status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   verification_status?: list<'matched'|'unverified'|'excess'>, // Filter by verification status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type ReturnUnverifiedItem array{
 *   description?: string, // Description of the unidentified item.
 *   name: string, // Name of the unidentified item. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   sku?: string, // SKU of the unidentified item.
 * }
 * @phpstan-type ReturnReceiptLineItemInputMatched array{
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   return_line_item_id: string, // The expected Return line. Required for matched and excess merchandise.
 *   type: 'matched', // Whether this observation matches a Return line, is unverified merchandise, or is known excess merchandise.
 *   unverified_item?: ReturnUnverifiedItem, // A buyer or catalog identity observation that has not been matched to a Return line.
 * }
 * @phpstan-type ReturnReceiptLineItemInputUnverified array{
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   return_line_item_id?: string, // The expected Return line. Required for matched and excess merchandise.
 *   type: 'unverified', // Whether this observation matches a Return line, is unverified merchandise, or is known excess merchandise.
 *   unverified_item: ReturnUnverifiedItem, // A buyer or catalog identity observation that has not been matched to a Return line.
 * }
 * @phpstan-type ReturnReceiptLineItemInputExcess array{
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   return_line_item_id: string, // The expected Return line. Required for matched and excess merchandise.
 *   type: 'excess', // Whether this observation matches a Return line, is unverified merchandise, or is known excess merchandise.
 *   unverified_item?: ReturnUnverifiedItem, // A buyer or catalog identity observation that has not been matched to a Return line.
 * }
 * @phpstan-type ReturnReceiptLineItemInput ReturnReceiptLineItemInputMatched|ReturnReceiptLineItemInputUnverified|ReturnReceiptLineItemInputExcess
 * @phpstan-type ReturnSourceSystemInput array{
 *   external_source_id?: string, // Your source system's identifier. Required when source_system_type is pos, wms, erp, or other; not allowed when source_system_type is manual. Don't put secrets in this field.
 *   source_system_type: 'manual'|'pos'|'wms'|'erp'|'other', // Source of the event: manual for a manual entry, pos for a point of sale, wms for a warehouse management system, erp for an enterprise resource planning system, or other for another external system. Flint-authored events use flint in responses.
 * }
 * @phpstan-type CreateReturnReceiptRequest array{
 *   correction_reason?: 'entry_error'|'duplicate_observation'|'source_correction'|'reconciliation_correction'|'other', // Why this observation replaces an earlier one. Send with `supersedes_return_receipt_id` or `supersedes_return_inspection_id`.
 *   correction_reason_message?: string, // Detail about `correction_reason`.
 *   external_actor_id?: string, // Your identifier for the actor who recorded the event. Don't put secrets in this field.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   line_items: list<ReturnReceiptLineItemInput>, // The lines recorded.
 *   received_at: string|\DateTimeInterface, // When the event occurred, at most 5 minutes in the future.
 *   receiving_location_id: string, // ID of the Location that received the goods.
 *   return_id: string, // ID of the Return the goods belong to.
 *   shipment_id?: string, // ID of the return shipment the goods arrived in. Absent when the receipt isn't tied to a shipment.
 *   source_system?: ReturnSourceSystemInput, // System that recorded the observation. `null` when no source system was recorded.
 *   supersedes_return_receipt_id?: string, // ID of the receipt this one corrects.
 * }
 * @phpstan-type VerifyReturnReceiptLineItemRequest array{
 *   expected_version?: int, // Optional version of the return receipt. A stale value returns VERSION_CONFLICT with the receipt ID and its current version.
 *   return_line_item_id: string, // ID of the Return line the units were matched to. Absent for unverified units.
 *   verification_reason: 'order_match_confirmed'|'sku_match_confirmed'|'inspection_confirmed'|'merchant_review'|'other', // Why the units were verified against the line.
 *   verification_reason_message?: string, // Detail about `verification_reason`.
 * }
 */
final class ReturnReceipts extends \Flint\Core\Service
{
    /**
     * List return receipts
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\ReturnReceipt>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/return-receipts', [], $params, null);
    }

    /**
     * Create return receipt
     *
     * @param CreateReturnReceiptRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\ReturnReceipt
    {
        return $this->api->call('POST /v1/return-receipts', [], $params, $idempotencyKey);
    }

    /**
     * Get return receipt
     *
     * @throws \Flint\FlintException
     */
    public function get(string $returnReceiptId): \Flint\Model\ReturnReceipt
    {
        return $this->api->call('GET /v1/return-receipts/{return_receipt_id}', [$returnReceiptId], null, null);
    }

    /**
     * Verify return receipt line item
     *
     * @param VerifyReturnReceiptLineItemRequest $params
     * @throws \Flint\FlintException
     */
    public function verifyLineItem(string $returnReceiptId, string $returnReceiptLineItemId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnReceipt
    {
        return $this->api->call('POST /v1/return-receipts/{return_receipt_id}/line-items/{return_receipt_line_item_id}/verify', [$returnReceiptId, $returnReceiptLineItemId], $params, $idempotencyKey);
    }
}
