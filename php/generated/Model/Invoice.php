<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<string> $cc_emails Additional recipients copied on the invoice email and every reminder.
 * @property-read string|null $closed_at When the current closed interval began. Cleared when status returns to open or partially_paid. A direct move between closed statuses preserves this timestamp.
 * @property-read \Flint\Model\InvoiceCollectionAutomatic|\Flint\Model\InvoiceCollectionBuyerInitiated|\Flint\Model\InvoiceCollectionExternal $collection How this invoice is collected, resolved when the draft is written. Send this object back when updating its collection policy.
 * @property-read 'none'|'inventory_blocked'|'resolved'|string $collection_block_status Whether collection is blocked. While it is inventory_blocked, collection attempts return 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait.
 * @property-read string $created_at When the invoice was created.
 * @property-read string|null $currently_due_schedule_entry_id The schedule entry that the next online payment applies to. Omitted when there is no schedule or no eligible entry due now.
 * @property-read \Flint\Model\ExpandedCustomerSummary|null $customer Summary of the billed customer. Returned only with expand=customer. Present only when `expand` includes `customer`; `null` when expanded and there is no related customer.
 * @property-read string|null $customer_id Customer billed by this invoice. Absent when the invoice has no customer.
 * @property-read 'email'|'caller_managed'|string|null $delivery_mode How issue delivered the invoice.
 * @property-read string|null $due_date Calendar due date in YYYY-MM-DD format, interpreted in timezone (UTC when absent). The outstanding balance becomes overdue only after this date ends. Automatic collection runs at the later of issue and the start of this date. With payment terms, issue computes this date from issued_at. Absent when there is no due date.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system. Use it as your sync key: it isn't printed on the invoice. `null` when unset.
 * @property-read string|null $footer Fine print at the bottom of the invoice and PDF. It cannot change after issue. `null` when unset.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me` responses do not include this field.
 * @property-read string $invoice_id Flint invoice ID.
 * @property-read string|null $invoice_number Sequential document number assigned when the invoice is issued. Numbering is per merchant, with test and live mode numbered independently.
 * @property-read bool $is_overdue Whether the invoice is open or partially_paid and past due with a balance remaining. Without schedule_entries, the due_date has ended in timezone (UTC when absent) and outstanding_money is above zero; with them, at least one entry is overdue. Computed when the invoice is read.
 * @property-read string|null $issued_at When the invoice was issued. Absent on a draft.
 * @property-read list<\Flint\Model\InvoiceLateFee> $late_fees Late fees assessed on this invoice, each with its paid, waived, written-off, and outstanding amounts. settlement_amounts.late_fee_money is their assessed total minus waivers.
 * @property-read string|null $memo Message to the customer, printed on the invoice and PDF. It cannot change after issue. `null` when unset.
 * @property-read string $merchant_id Merchant that owns this invoice.
 * @property-read array<string, string>|null $metadata Caller-owned metadata.
 * @property-read \Flint\Model\ExpandedOrderSummary|null $order Summary of the backing order. Returned only with expand=order. Present only when `expand` includes `order`; `null` when expanded and there is no related order.
 * @property-read string $order_id The order this invoice bills. Every invoice has one; quick pay creates it.
 * @property-read string|null $paid_at When the invoice most recently became paid. Cleared when status leaves paid and set again on a later paid transition.
 * @property-read \Flint\Model\InvoicePaymentDueDate|\Flint\Model\InvoicePaymentDueNone|\Flint\Model\InvoicePaymentDuePaymentTerms $payment_due The resolved due-date policy. Send this object back when updating the draft; payment_terms captures the term's current revision again.
 * @property-read \Flint\Model\InvoicePaymentTermsSnapshot|null $payment_terms_snapshot The payment term captured on the draft, with its due date rule and late fee policy. Later changes to the payment term don't affect this invoice.
 * @property-read string|null $placing_checkout_session_id The checkout session whose buyer placed this invoice's order on account. Null when you created the invoice yourself.
 * @property-read \Flint\Model\PlatformFeeRule|null $platform_fee_rule The active rule for payments Flint collects for this invoice. Omitted when no rule is set.
 * @property-read string|null $po_number The buyer's purchase order number, printed on the invoice and PDF. It cannot change after issue. `null` when unset.
 * @property-read \Flint\Model\PricingAmounts $pricing_amounts The invoice pricing totals, frozen at issue. A draft previews the backing order. total_money excludes late fees, which are in settlement_amounts.late_fee_money.
 * @property-read string|null $public_url The hosted invoice link where the buyer views and pays the invoice. Present after issue on API reads, except a list filtered by idempotency_key; webhook payloads leave it out. regenerate-public-link replaces it. Anyone with the link can open the invoice, so treat it as a secret.
 * @property-read string|null $quote_id The quote whose acceptance created this invoice. Null when the invoice did not come from a quote.
 * @property-read string|null $recipient_email Where Flint emails the invoice and its reminders. Email delivery requires it at issue. `null` when unset.
 * @property-read string|null $reference Your reference for the invoice, printed on the invoice and PDF. The buyer's purchase order number goes in po_number. It cannot change after issue. `null` when unset.
 * @property-read 'none'|'partially_refunded'|'refunded'|string $refund_status How much of the collected money has been refunded. It doesn't change status.
 * @property-read bool $reminders_paused Whether automatic reminders are paused. Set reminders_paused on PATCH /v1/invoices/{invoice_id} to change it.
 * @property-read string|null $reminders_paused_at When automatic reminders were paused. Absent while reminders are active.
 * @property-read \Flint\Model\Address|null $remit_to_address Where the buyer sends offline payments, shown on the invoice. Defaults to the invoice settings remit-to address.
 * @property-read list<\Flint\Model\InvoiceScheduleEntry> $schedule_entries The payment schedule, in schedule order. Always [] when the invoice has no schedule and is collected in one balance.
 * @property-read string|null $scheduled_issue_at When Flint will issue and deliver this draft. `null` when no issue is scheduled. Cleared when the draft is issued or voided, or when you send null.
 * @property-read string|null $service_date The calendar date of the billed service, in YYYY-MM-DD format. The invoice and PDF print it as written, without timezone conversion. `null` when unset.
 * @property-read \Flint\Model\InvoiceSettlementAmounts $settlement_amounts Payments, refunds, write-offs, allocated credit notes, late fees, and the remaining invoice balance. The remaining balance equals pricing_amounts.total_money plus late_fee_money, minus paid_money, credited_money, and written_off_money, floored at zero. It is 0 on paid, credited, uncollectible, and voided invoices, and equals the invoice price on a draft. Refunds and card chargebacks don't change it. Lost bank returns reopen the balance.
 * @property-read \Flint\Model\InvoiceSnapshot|null $snapshot The billing content of the invoice: line items, discounts, charges, tip, and tax. A draft previews the backing order; issue freezes it, and later order changes don't reach an issued invoice.
 * @property-read 'draft'|'open'|'partially_paid'|'paid'|'voided'|'uncollectible'|'credited'|string $status Current invoice status. paid and credited close the current balance and can reopen to open or partially_paid after a payment or credit allocation reversal; invoice.reopened reports that change. An uncollectible invoice accepts manual recovery payments and becomes paid when fully recovered; reversals restore the write-off. voided is final. Refunds change refund_status without reopening the balance. An ACH bank return reverses paid_money and reopens the balance. A lost card chargeback leaves paid_money, the balance, and status unchanged; collecting it again requires a new invoice.
 * @property-read string|null $subscription_id The subscription the backing order belongs to, copied when the draft is created and never changed. `null` when the order isn't part of a subscription.
 * @property-read list<'collect'|'issue'|'mark_uncollectible'|'request_payment'|'void'|string> $supported_actions Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of the caller's permissions; each action still requires its route's scope. Always [] when no action is available.
 * @property-read string|null $timezone IANA time zone snapshot for invoice due dates, reminders, and late fee calendar days. Taken from the merchant's timezone when the draft is written, or UTC when unset. Later merchant changes do not alter this invoice's calendar.
 * @property-read string|null $uncollectible_at When the invoice was marked uncollectible.
 * @property-read string $updated_at When the invoice last changed.
 * @property-read int $version Current invoice version. Send this as expected_version when updating the draft.
 * @property-read string|null $viewed_at When the buyer first opened the invoice through its hosted invoice link. Recorded on a best-effort basis.
 * @property-read string|null $voided_at When the invoice was voided.
 */
class Invoice extends \Flint\FlintObject
{
    protected const FIELDS = ['cc_emails', 'closed_at', 'collection', 'collection_block_status', 'created_at', 'currently_due_schedule_entry_id', 'customer', 'customer_id', 'delivery_mode', 'due_date', 'external_reference_id', 'footer', 'idempotency_key', 'invoice_id', 'invoice_number', 'is_overdue', 'issued_at', 'late_fees', 'memo', 'merchant_id', 'metadata', 'order', 'order_id', 'paid_at', 'payment_due', 'payment_terms_snapshot', 'placing_checkout_session_id', 'platform_fee_rule', 'po_number', 'pricing_amounts', 'public_url', 'quote_id', 'recipient_email', 'reference', 'refund_status', 'reminders_paused', 'reminders_paused_at', 'remit_to_address', 'schedule_entries', 'scheduled_issue_at', 'service_date', 'settlement_amounts', 'snapshot', 'status', 'subscription_id', 'supported_actions', 'timezone', 'uncollectible_at', 'updated_at', 'version', 'viewed_at', 'voided_at'];
    protected const TYPES = [
        'collection' => ['mode' => ['automatic' => \Flint\Model\InvoiceCollectionAutomatic::class, 'buyer_initiated' => \Flint\Model\InvoiceCollectionBuyerInitiated::class, 'external' => \Flint\Model\InvoiceCollectionExternal::class]],
        'customer' => \Flint\Model\ExpandedCustomerSummary::class,
        'late_fees' => [\Flint\Model\InvoiceLateFee::class],
        'metadata' => ['*' => null],
        'order' => \Flint\Model\ExpandedOrderSummary::class,
        'payment_due' => ['type' => ['date' => \Flint\Model\InvoicePaymentDueDate::class, 'none' => \Flint\Model\InvoicePaymentDueNone::class, 'payment_terms' => \Flint\Model\InvoicePaymentDuePaymentTerms::class]],
        'payment_terms_snapshot' => \Flint\Model\InvoicePaymentTermsSnapshot::class,
        'platform_fee_rule' => \Flint\Model\PlatformFeeRule::class,
        'pricing_amounts' => \Flint\Model\PricingAmounts::class,
        'remit_to_address' => \Flint\Model\Address::class,
        'schedule_entries' => [\Flint\Model\InvoiceScheduleEntry::class],
        'settlement_amounts' => \Flint\Model\InvoiceSettlementAmounts::class,
        'snapshot' => \Flint\Model\InvoiceSnapshot::class,
    ] + parent::TYPES;
}
