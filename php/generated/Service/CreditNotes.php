<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   invoice_id?: string, // Filter by invoice.
 *   customer_id?: string, // Filter by the source invoice's current customer_id.
 *   reason?: list<'returned_goods'|'order_adjustment'|'billing_error'|'goodwill'|'other'>, // Filter by credit note reason. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   query?: string, // Search across credit note ID, credit note number, memo, and external reference ID. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as cn_01.
 *   status?: list<'draft'|'issued'|'voided'>, // Filter by status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   expand?: list<'invoice'>, // Include related objects in the response. Supported expansions: invoice. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type CreditNoteCorrectionRequestQuantityInput array{
 *   quantity: int, // Positive whole units; fractional quantities are not supported. No more than the source line's remaining uncredited quantity. Credits that fraction of its remaining billed value, rounded half up once at line level. Earlier amount corrections reduce that remaining value without consuming quantity. A share that rounds to zero is rejected; use a larger quantity or a positive amount.
 *   type: 'quantity', // quantity credits whole units and requires quantity. amount credits a named figure and requires amount_money. The two are mutually exclusive.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type CreditNoteCorrectionRequestAmountInput array{
 *   amount_money: Money, // Positive billed value to credit in the invoice currency, no more than the frozen source line's remaining value. Consumes proportional remaining tax and discount without consuming quantity; later quantity corrections use the reduced remaining value.
 *   type: 'amount', // quantity credits whole units and requires quantity. amount credits a named figure and requires amount_money. The two are mutually exclusive.
 * }
 * @phpstan-type CreditNoteCorrectionRequestInput CreditNoteCorrectionRequestQuantityInput|CreditNoteCorrectionRequestAmountInput
 * @phpstan-type CreditNoteLineItemInput array{
 *   correction: CreditNoteCorrectionRequestInput, // How much of the invoice line to credit, by quantity or by amount.
 *   credit_note_line_item_id?: string, // Existing credit note line item to retain. Omit to create a new line item.
 *   invoice_line_item_id: string, // The invoice snapshot line to credit.
 * }
 * @phpstan-type CreateCreditNoteRequest array{
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   invoice_id: string, // The invoice to correct. It has to be past draft and not voided.
 *   line_items?: list<CreditNoteLineItemInput>, // Initial draft corrections. Omit or send [] to create an empty draft. Null is not accepted.
 *   memo?: string, // Free text shown on the credit note, up to 4096 characters.
 *   reason: 'returned_goods'|'order_adjustment'|'billing_error'|'goodwill'|'other', // Why the invoice is being corrected: returned_goods, order_adjustment, billing_error, goodwill, or other. Shown on the credit note document.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'invoice'>, // Include related objects in the response. Supported expansions: invoice. Include the source invoice summary with expand=invoice. Requires commerce.credit_notes.read and commerce.invoices.read. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type UpdateCreditNoteRequest array{
 *   expected_version?: int, // Credit note version last read. Required when line_items is present. Required when any of these fields is present: line_items.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   line_items?: list<CreditNoteLineItemInput>, // Full replacement of the draft's owned line collection; requires expected_version. Recalculates corrections from current remaining creditable pools. After VERSION_CONFLICT, replace the existing corrections using current_version as expected_version, review the new amounts, and issue again. Scalar memo or reason changes do not reprice lines.
 *   memo?: string|null, // Send null to clear it.
 *   reason?: 'returned_goods'|'order_adjustment'|'billing_error'|'goodwill'|'other', // Why the invoice is being corrected: returned_goods, order_adjustment, billing_error, goodwill, or other. Cannot be null; omit it to keep the current reason.
 * }
 * @phpstan-type ListAllocationsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 * }
 * @phpstan-type CreateCreditNoteAllocationRequest array{
 *   amount_money: Money, // Credit to apply, no more than the credit note's available_money or the invoice's outstanding balance.
 *   expected_credit_note_version?: int, // Credit note version last read. Optional; a stale version returns VERSION_CONFLICT.
 * }
 * @phpstan-type ResourceVersionRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 * }
 * @phpstan-type CreditNoteIssueAllocationInput array{
 *   amount_money?: Money, // Credit to apply. Omit to apply the smaller of the credit available after issue and the invoice's outstanding balance. An explicit amount must be positive, use the invoice's currency, and fit both balances. Either way, the allocation must leave the order's unpaid tip outstanding.
 * }
 * @phpstan-type CreditNoteRefundInput array{
 *   amount_money?: Money, // Credit to refund. Omit to refund all available credit, which Flint resolves once when it accepts the request.
 *   reason?: 'duplicate'|'fraudulent'|'requested_by_customer'|'defective_product'|'wrong_item_shipped'|'never_received'|'not_as_described'|'arrived_too_late'|'customer_changed_mind'|'better_price_found'|'accidental_order'|'other'|'out_of_stock', // Why the refund is being made. Omit to record no reason.
 *   reason_message?: string, // Optional note explaining the refund, up to 1,024 characters.
 * }
 * @phpstan-type IssueCreditNoteRequest array{
 *   allocation?: CreditNoteIssueAllocationInput, // Issue the credit note and apply credit to its invoice atomically. If the allocation fails, the note stays a draft. Omit amount_money to apply the smaller of the credit available after issue and the invoice's outstanding balance. Cannot be combined with refund.
 *   expected_version?: int, // Credit note version last read. Optional; a stale version returns VERSION_CONFLICT.
 *   refund?: CreditNoteRefundInput, // Create a linked refund when the credit note is issued. Requires both credit-note and refund write permissions and a paid invoice. Cannot be combined with allocation.
 * }
 */
final class CreditNotes extends \Flint\Core\Service
{
    /**
     * List credit notes
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\CreditNote>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/credit-notes', [], $params, null);
    }

    /**
     * Create credit note
     *
     * @param CreateCreditNoteRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CreditNote
    {
        return $this->api->call('POST /v1/credit-notes', [], $params, $idempotencyKey);
    }

    /**
     * Get credit note
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $creditNoteId, #[\SensitiveParameter] array $params = []): \Flint\Model\CreditNote
    {
        return $this->api->call('GET /v1/credit-notes/{credit_note_id}', [$creditNoteId], $params, null);
    }

    /**
     * Update credit note
     *
     * @param UpdateCreditNoteRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $creditNoteId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CreditNote
    {
        return $this->api->call('PATCH /v1/credit-notes/{credit_note_id}', [$creditNoteId], $params, $idempotencyKey);
    }

    /**
     * List credit note allocations
     *
     * @param ListAllocationsParams $params
     * @return \Flint\Page<\Flint\Model\CreditNoteAllocation>
     * @throws \Flint\FlintException
     */
    public function listAllocations(string $creditNoteId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/credit-notes/{credit_note_id}/allocations', [$creditNoteId], $params, null);
    }

    /**
     * Allocate credit note
     *
     * @param CreateCreditNoteAllocationRequest $params
     * @throws \Flint\FlintException
     */
    public function createAllocation(string $creditNoteId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\CreditNoteAllocationResult
    {
        return $this->api->call('POST /v1/credit-notes/{credit_note_id}/allocations', [$creditNoteId], $params, $idempotencyKey);
    }

    /**
     * Get credit note allocation
     *
     * @throws \Flint\FlintException
     */
    public function getAllocation(string $creditNoteId, string $creditNoteAllocationId): \Flint\Model\CreditNoteAllocation
    {
        return $this->api->call('GET /v1/credit-notes/{credit_note_id}/allocations/{credit_note_allocation_id}', [$creditNoteId, $creditNoteAllocationId], null, null);
    }

    /**
     * Reverse credit note allocation
     *
     * @param ResourceVersionRequest $params
     * @throws \Flint\FlintException
     */
    public function reverseAllocation(string $creditNoteId, string $creditNoteAllocationId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\CreditNoteAllocationResult
    {
        return $this->api->call('POST /v1/credit-notes/{credit_note_id}/allocations/{credit_note_allocation_id}/reverse', [$creditNoteId, $creditNoteAllocationId], func_num_args() > 2 ? $params : null, $idempotencyKey);
    }

    /**
     * Issue credit note
     *
     * @param IssueCreditNoteRequest $params
     * @throws \Flint\FlintException
     */
    public function issue(string $creditNoteId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\IssueCreditNoteResult
    {
        return $this->api->call('POST /v1/credit-notes/{credit_note_id}/issue', [$creditNoteId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Download credit note PDF
     *
     * @throws \Flint\FlintException
     */
    public function getPDF(string $creditNoteId): \Flint\Download
    {
        return $this->api->call('GET /v1/credit-notes/{credit_note_id}/pdf', [$creditNoteId], null, null);
    }

    /**
     * Void credit note
     *
     * @param ResourceVersionRequest $params
     * @throws \Flint\FlintException
     */
    public function void(string $creditNoteId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\CreditNote
    {
        return $this->api->call('POST /v1/credit-notes/{credit_note_id}/void', [$creditNoteId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
