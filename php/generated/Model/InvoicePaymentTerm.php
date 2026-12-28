<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\InvoicePaymentTermCalculationDayOfMonth|\Flint\Model\InvoicePaymentTermCalculationDayOfNextMonth|\Flint\Model\InvoicePaymentTermCalculationDaysAfterMonthEnd|\Flint\Model\InvoicePaymentTermCalculationNetDays|\Flint\Model\InvoicePaymentTermCalculationOnReceipt $calculation Rule used to calculate the invoice's due date when it is issued.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read string $invoice_payment_term_id ID of the payment term captured on this invoice.
 * @property-read \Flint\Model\InvoiceLateFeePolicyFixed|\Flint\Model\InvoiceLateFeePolicyPercentage|null $late_fee_policy One-time late fee policy captured with this term. Absent when no late fee policy applies.
 * @property-read string $merchant_id ID of the merchant this resource belongs to.
 * @property-read string $name Name of the payment term shown on invoices.
 * @property-read 'active'|'archived'|string $status Whether the term can be selected for new invoices. Archiving preserves terms captured on existing invoices.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class InvoicePaymentTerm extends \Flint\FlintObject
{
    protected const FIELDS = ['calculation', 'created_at', 'external_reference_id', 'invoice_payment_term_id', 'late_fee_policy', 'merchant_id', 'name', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'calculation' => ['type' => ['day_of_month' => \Flint\Model\InvoicePaymentTermCalculationDayOfMonth::class, 'day_of_next_month' => \Flint\Model\InvoicePaymentTermCalculationDayOfNextMonth::class, 'days_after_month_end' => \Flint\Model\InvoicePaymentTermCalculationDaysAfterMonthEnd::class, 'net_days' => \Flint\Model\InvoicePaymentTermCalculationNetDays::class, 'on_receipt' => \Flint\Model\InvoicePaymentTermCalculationOnReceipt::class]],
        'late_fee_policy' => ['type' => ['fixed' => \Flint\Model\InvoiceLateFeePolicyFixed::class, 'percentage' => \Flint\Model\InvoiceLateFeePolicyPercentage::class]],
    ] + parent::TYPES;
}
