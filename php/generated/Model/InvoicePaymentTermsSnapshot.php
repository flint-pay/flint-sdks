<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\InvoicePaymentTermCalculationDayOfMonth|\Flint\Model\InvoicePaymentTermCalculationDayOfNextMonth|\Flint\Model\InvoicePaymentTermCalculationDaysAfterMonthEnd|\Flint\Model\InvoicePaymentTermCalculationNetDays|\Flint\Model\InvoicePaymentTermCalculationOnReceipt $calculation Rule used to calculate the invoice's due date when it is issued.
 * @property-read string $invoice_payment_term_id ID of the payment term captured on this invoice.
 * @property-read \Flint\Model\InvoiceLateFeePolicyFixed|\Flint\Model\InvoiceLateFeePolicyPercentage|null $late_fee_policy One-time late fee policy captured with this term. Absent when no late fee policy applies.
 * @property-read string $name Name of the payment term shown on invoices.
 * @property-read int $version Version of the invoice payment term captured in this snapshot.
 */
class InvoicePaymentTermsSnapshot extends \Flint\FlintObject
{
    protected const FIELDS = ['calculation', 'invoice_payment_term_id', 'late_fee_policy', 'name', 'version'];
    protected const TYPES = [
        'calculation' => ['type' => ['day_of_month' => \Flint\Model\InvoicePaymentTermCalculationDayOfMonth::class, 'day_of_next_month' => \Flint\Model\InvoicePaymentTermCalculationDayOfNextMonth::class, 'days_after_month_end' => \Flint\Model\InvoicePaymentTermCalculationDaysAfterMonthEnd::class, 'net_days' => \Flint\Model\InvoicePaymentTermCalculationNetDays::class, 'on_receipt' => \Flint\Model\InvoicePaymentTermCalculationOnReceipt::class]],
        'late_fee_policy' => ['type' => ['fixed' => \Flint\Model\InvoiceLateFeePolicyFixed::class, 'percentage' => \Flint\Model\InvoiceLateFeePolicyPercentage::class]],
    ] + parent::TYPES;
}
