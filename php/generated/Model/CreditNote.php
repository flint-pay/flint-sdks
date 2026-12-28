<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $allocated_money Credit applied to the invoice, net of reversed allocations.
 * @property-read \Flint\Model\Money $available_money Credit available to allocate or refund. Zero on draft and voided notes. On issued notes, total_money equals allocated_money plus pending_refund_money plus refunded_money plus available_money.
 * @property-read \Flint\Model\TaxIdentity|null $buyer_tax_identity Identity frozen on the source invoice at issue. Later profile edits do not change this document. `null` when no buyer tax identity was captured on the source invoice. Customer deletion preserves identities captured on issued invoices and credit notes.
 * @property-read string $created_at When the credit note was created.
 * @property-read string $credit_note_id Unique identifier of the credit note.
 * @property-read string|null $credit_note_number Assigned at issue and stable from then on. Absent while the credit note is a draft.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system. `null` when unset.
 * @property-read \Flint\Model\ExpandedInvoiceSummary|null $invoice Summary of the source invoice. Returned only with expand=invoice.
 * @property-read string $invoice_id The invoice this credit note corrects.
 * @property-read string|null $issued_at When the credit note was issued. Absent on a draft.
 * @property-read 'pending'|'succeeded'|'partially_succeeded'|'failed'|string|null $latest_refund_status Status of the latest refund requested through this credit note. Absent when the note has no requested refund.
 * @property-read list<\Flint\Model\CreditNoteLineItem> $line_items Itemized corrections against frozen invoice lines. Amount and quantity corrections share each source line's remaining value, discount, and tax across issued credit notes that have not been voided. Drafts reserve no credit.
 * @property-read string|null $memo Free text shown on the credit note, up to 4096 characters. `null` when unset.
 * @property-read string $merchant_id The merchant that owns the credit note.
 * @property-read \Flint\Model\Money $pending_refund_money Credit reserved by linked refunds that have not resolved yet. Released if a refund fails or is canceled.
 * @property-read 'returned_goods'|'order_adjustment'|'billing_error'|'goodwill'|'other'|string $reason Why the invoice is being corrected. Shown on the credit note document.
 * @property-read \Flint\Model\Money $refunded_money Credit consumed by linked refunds that succeeded.
 * @property-read \Flint\Model\TaxIdentity|null $seller_tax_identity Identity frozen on the source invoice at issue. Later profile edits do not change this document. `null` when no seller tax identity was captured.
 * @property-read 'draft'|'issued'|'voided'|string $status draft while the credit note is editable, issued once it is numbered and frozen, voided once withdrawn.
 * @property-read list<'issue'|'void'|string> $supported_actions Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of the caller's permissions; each action still requires its route's scope. Always [] when no action is available.
 * @property-read list<\Flint\Model\CreditNoteTaxBreakdownFlatAmount|\Flint\Model\CreditNoteTaxBreakdownPercentage> $tax_breakdowns Tax credited on the corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax rows match the corrections.
 * @property-read list<\Flint\Model\TaxCurrencyConversion> $tax_currency_conversions The credit note's VAT stated in the currency of the country that charges it, frozen at issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and rate_source from snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount converted the same way. Always [] on drafts and when the invoice froze no conversion. The credit note PDF prints the same figures.
 * @property-read \Flint\Model\Money $total_money The face value of the credit note, the sum of its lines.
 * @property-read string $updated_at When the credit note last changed.
 * @property-read int $version Current credit note version. Send this as expected_version when updating the draft.
 * @property-read string|null $voided_at When the credit note was voided. Absent unless its status is voided.
 */
class CreditNote extends \Flint\FlintObject
{
    protected const FIELDS = ['allocated_money', 'available_money', 'buyer_tax_identity', 'created_at', 'credit_note_id', 'credit_note_number', 'external_reference_id', 'invoice', 'invoice_id', 'issued_at', 'latest_refund_status', 'line_items', 'memo', 'merchant_id', 'pending_refund_money', 'reason', 'refunded_money', 'seller_tax_identity', 'status', 'supported_actions', 'tax_breakdowns', 'tax_currency_conversions', 'total_money', 'updated_at', 'version', 'voided_at'];
    protected const TYPES = [
        'allocated_money' => \Flint\Model\Money::class,
        'available_money' => \Flint\Model\Money::class,
        'buyer_tax_identity' => \Flint\Model\TaxIdentity::class,
        'invoice' => \Flint\Model\ExpandedInvoiceSummary::class,
        'line_items' => [\Flint\Model\CreditNoteLineItem::class],
        'pending_refund_money' => \Flint\Model\Money::class,
        'refunded_money' => \Flint\Model\Money::class,
        'seller_tax_identity' => \Flint\Model\TaxIdentity::class,
        'tax_breakdowns' => [['calculation_type' => ['flat_amount' => \Flint\Model\CreditNoteTaxBreakdownFlatAmount::class, 'percentage' => \Flint\Model\CreditNoteTaxBreakdownPercentage::class]]],
        'tax_currency_conversions' => [\Flint\Model\TaxCurrencyConversion::class],
        'total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
