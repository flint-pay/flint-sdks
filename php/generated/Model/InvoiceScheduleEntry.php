<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\InvoiceScheduleAmountSpecificationFixed|\Flint\Model\InvoiceScheduleAmountSpecificationPercentage|\Flint\Model\InvoiceScheduleAmountSpecificationRemainingBalance $amount_specification How the entry's amount is set: a fixed amount, a percent of the invoice total, or the remaining balance.
 * @property-read \Flint\Model\Money|null $collection_pending_money The part of outstanding_money that Flint is verifying from an earlier collection request. This amount is unavailable for another online payment while verification is pending. Omitted when nothing is under verification.
 * @property-read \Flint\Model\Money $credited_money Credit note credit allocated to this entry, minus reversed allocations.
 * @property-read \Flint\Model\InvoiceScheduleDueAtIssue|\Flint\Model\InvoiceScheduleDueDate|\Flint\Model\InvoiceScheduleDueInvoiceDueDate|\Flint\Model\InvoiceScheduleDueOnRequest $due When the entry is due.
 * @property-read string $invoice_schedule_entry_id Flint invoice schedule entry ID. Kept across draft edits that send it back with the entry.
 * @property-read 'deposit'|'installment'|'balance'|string $kind The entry's role in the schedule.
 * @property-read \Flint\Model\Money $outstanding_money What is still owed on this entry, including its unpaid late fee, never below zero.
 * @property-read \Flint\Model\Money $paid_money Payments applied to this entry, minus reversed payments, including payments toward its late fee. Dispute losses don't reduce it. It can exceed total_money when the entry carries a late fee.
 * @property-read 'pending'|'due'|'partially_satisfied'|'satisfied'|'overdue'|'refunded'|'voided'|string $status The entry's payment status, computed when the invoice is read. It follows the entry's balance and due time. Voiding the invoice cancels any entry with a remaining balance.
 * @property-read \Flint\Model\Money $total_money The entry's share of the invoice total, resolved from amount_specification against pricing_amounts.total_money. Recomputed on draft edits and fixed at issue. Excludes late fees.
 * @property-read \Flint\Model\Money $written_off_money The part of this entry written off when the invoice was marked uncollectible, including its unpaid late fee.
 */
class InvoiceScheduleEntry extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_specification', 'collection_pending_money', 'credited_money', 'due', 'invoice_schedule_entry_id', 'kind', 'outstanding_money', 'paid_money', 'status', 'total_money', 'written_off_money'];
    protected const TYPES = [
        'amount_specification' => ['type' => ['fixed' => \Flint\Model\InvoiceScheduleAmountSpecificationFixed::class, 'percentage' => \Flint\Model\InvoiceScheduleAmountSpecificationPercentage::class, 'remaining_balance' => \Flint\Model\InvoiceScheduleAmountSpecificationRemainingBalance::class]],
        'collection_pending_money' => \Flint\Model\Money::class,
        'credited_money' => \Flint\Model\Money::class,
        'due' => ['type' => ['at_issue' => \Flint\Model\InvoiceScheduleDueAtIssue::class, 'date' => \Flint\Model\InvoiceScheduleDueDate::class, 'invoice_due_date' => \Flint\Model\InvoiceScheduleDueInvoiceDueDate::class, 'on_request' => \Flint\Model\InvoiceScheduleDueOnRequest::class]],
        'outstanding_money' => \Flint\Model\Money::class,
        'paid_money' => \Flint\Model\Money::class,
        'total_money' => \Flint\Model\Money::class,
        'written_off_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
