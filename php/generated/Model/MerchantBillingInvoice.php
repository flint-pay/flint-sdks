<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $applied_credit_money Credit applied to the invoice: the sum of its credit line items. Never more than subtotal_money.
 * @property-read string $created_at When Flint created the invoice.
 * @property-read string $due_at When payment of the invoice is due.
 * @property-read string $invoice_number Unique invoice number; don't parse it. New numbers use FLINT-{account code}-{0001}, sequential per billing account; existing numbers are retained.
 * @property-read string $issued_at When Flint issued the invoice.
 * @property-read list<\Flint\Model\MerchantBillingInvoiceLineItem> $line_items Invoice-owned line items. Subscription totals sum to subtotal_money; credit totals sum to applied_credit_money.
 * @property-read string $merchant_billing_invoice_id Stable identifier of the invoice.
 * @property-read \Flint\Model\Money $outstanding_money Part of total_money Flint still has to collect.
 * @property-read string|null $paid_at When the invoice was paid. Removed if a reversed collection reopens it.
 * @property-read string $period_end_at Exclusive invoice billing period end as an RFC 3339 UTC instant.
 * @property-read string $period_start_at Inclusive invoice billing period start as an RFC 3339 UTC instant.
 * @property-read 'open'|'paid'|'written_off'|string $status Collection state of the invoice: open, paid, or written_off. Flint issues an invoice as open and marks it paid once collected; a reversed collection returns it to open, and written_off means Flint stopped collecting it.
 * @property-read \Flint\Model\Money $subtotal_money Sum of the subscription line items, before credit.
 * @property-read \Flint\Model\Money $total_money What the invoice charges: subtotal_money minus applied_credit_money.
 * @property-read string $updated_at When the invoice last changed.
 */
class MerchantBillingInvoice extends \Flint\FlintObject
{
    protected const FIELDS = ['applied_credit_money', 'created_at', 'due_at', 'invoice_number', 'issued_at', 'line_items', 'merchant_billing_invoice_id', 'outstanding_money', 'paid_at', 'period_end_at', 'period_start_at', 'status', 'subtotal_money', 'total_money', 'updated_at'];
    protected const TYPES = [
        'applied_credit_money' => \Flint\Model\Money::class,
        'line_items' => [\Flint\Model\MerchantBillingInvoiceLineItem::class],
        'outstanding_money' => \Flint\Model\Money::class,
        'subtotal_money' => \Flint\Model\Money::class,
        'total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
