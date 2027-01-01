<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\InvoiceScheduleAmountSpecificationFixed|\Flint\Model\InvoiceScheduleAmountSpecificationPercentage|\Flint\Model\InvoiceScheduleAmountSpecificationRemainingBalance $amount_specification How the schedule entry's amount is calculated.
 * @property-read \Flint\Model\InvoiceScheduleDueAtIssue|\Flint\Model\InvoiceScheduleDueDate|\Flint\Model\InvoiceScheduleDueInvoiceDueDate|\Flint\Model\InvoiceScheduleDueOnRequest $due When this schedule entry is due.
 * @property-read 'deposit'|'installment'|'balance'|string $kind The entry's role in the payment schedule.
 * @property-read string $quote_schedule_entry_id Unique identifier for this quote schedule entry, prefixed `qse_`.
 * @property-read \Flint\Model\Money $total_money Amount after applicable discounts, charges, and tax.
 */
class QuoteScheduleEntry extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_specification', 'due', 'kind', 'quote_schedule_entry_id', 'total_money'];
    protected const TYPES = [
        'amount_specification' => ['type' => ['fixed' => \Flint\Model\InvoiceScheduleAmountSpecificationFixed::class, 'percentage' => \Flint\Model\InvoiceScheduleAmountSpecificationPercentage::class, 'remaining_balance' => \Flint\Model\InvoiceScheduleAmountSpecificationRemainingBalance::class]],
        'due' => ['type' => ['at_issue' => \Flint\Model\InvoiceScheduleDueAtIssue::class, 'date' => \Flint\Model\InvoiceScheduleDueDate::class, 'invoice_due_date' => \Flint\Model\InvoiceScheduleDueInvoiceDueDate::class, 'on_request' => \Flint\Model\InvoiceScheduleDueOnRequest::class]],
        'total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
