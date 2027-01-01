<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'none'|'inventory_blocked'|'resolved'|string|null $collection_block_status Whether collection is blocked. While it is inventory_blocked, collection attempts return 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait.
 * @property-read string|null $created_at When the invoice was created.
 * @property-read string|null $customer_id Customer billed by the invoice. Absent when the invoice has no customer.
 * @property-read string|null $due_date Calendar due date in YYYY-MM-DD format, interpreted in timezone (UTC when absent). The outstanding balance becomes overdue only after this date ends. Automatic collection runs at the later of issue and the start of this date. With payment terms, issue computes this date from issued_at. Absent when there is no due date.
 * @property-read string $invoice_id Flint invoice ID.
 * @property-read string|null $invoice_number Sequential document number assigned when the invoice is issued. Absent on a draft.
 * @property-read bool $is_overdue Whether the invoice is open or partially_paid and past due with a balance remaining, as is_overdue on the full Invoice reports it.
 * @property-read string|null $order_id The order the invoice bills.
 * @property-read \Flint\Model\PricingAmounts $pricing_amounts The invoice pricing totals, frozen at issue; a draft previews the backing order.
 * @property-read 'none'|'partially_refunded'|'refunded'|string|null $refund_status How much of the collected money has been refunded. It doesn't change status.
 * @property-read \Flint\Model\InvoiceSettlementAmounts $settlement_amounts The same settlement amounts as the full Invoice.
 * @property-read 'draft'|'open'|'partially_paid'|'paid'|'voided'|'uncollectible'|'credited'|string $status Current invoice status. paid and credited close the current balance and can reopen to open or partially_paid after a payment or credit allocation reversal; invoice.reopened reports that change. An uncollectible invoice accepts manual recovery payments and becomes paid when fully recovered; reversals restore the write-off. voided is final. Refunds change refund_status without reopening the balance. An ACH bank return reverses paid_money and reopens the balance. A lost card chargeback leaves paid_money, the balance, and status unchanged; collecting it again requires a new invoice.
 * @property-read list<'collect'|'issue'|'mark_uncollectible'|'request_payment'|'void'|string> $supported_actions Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of the caller's permissions; each action still requires its route's scope. Always [] when no action is available.
 * @property-read string|null $updated_at When the invoice last changed.
 */
class ExpandedInvoiceSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['collection_block_status', 'created_at', 'customer_id', 'due_date', 'invoice_id', 'invoice_number', 'is_overdue', 'order_id', 'pricing_amounts', 'refund_status', 'settlement_amounts', 'status', 'supported_actions', 'updated_at'];
    protected const TYPES = [
        'pricing_amounts' => \Flint\Model\PricingAmounts::class,
        'settlement_amounts' => \Flint\Model\InvoiceSettlementAmounts::class,
    ] + parent::TYPES;
}
