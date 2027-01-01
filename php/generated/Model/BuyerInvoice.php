<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\BuyerInvoicePaymentAttempt|null $active_payment_attempt The payment attempt in progress for this invoice, such as a bank debit still processing. Omitted when none is open. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET /v1/me/invoices` omits it.
 * @property-read 'active'|'unavailable'|string|null $automatic_collection_status Whether automatic collection is currently available. Present on GET /v1/me/invoices/{invoice_id} for automatic invoices that are open or partially paid with a balance remaining. Omitted from GET /v1/me/invoices. Use the payment schedule for dates and buyer_actions for paying now.
 * @property-read list<\Flint\Model\InvoiceDocumentRow>|null $balance_rows What changed after the invoice was issued, in display order, such as late fees, payments, credit notes, and write-offs. When present, rows where `is_informational` is `false` sum to `settlement_amounts.outstanding_money`. The opening `total` row contributes to the sum; the closing `amount_due` row is informational and states it. `[]` when nothing changed or the invoice is voided. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET /v1/me/invoices` omits it.
 * @property-read list<\Flint\Model\BuyerAction> $buyer_actions What the buyer can do with the invoice: pay. pay is available when a checkout session can take a payment now, and then required. Its due_at deadline is the end of the invoice or installment due_date in the invoice timezone (UTC when absent).
 * @property-read list<string> $cc_emails Additional recipients copied on the invoice email and every reminder.
 * @property-read string|null $closed_at When the current closed interval began. Cleared when status returns to open or partially_paid. A direct move between closed statuses preserves this timestamp.
 * @property-read 'none'|'inventory_blocked'|'resolved'|string $collection_block_status Whether collection is blocked. While it is inventory_blocked, collection attempts return 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait.
 * @property-read 'buyer_initiated'|'automatic'|'external'|string|null $collection_mode How the invoice is collected: buyer_initiated, automatic, or external. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET /v1/me/invoices` omits it.
 * @property-read string $created_at When the invoice was created.
 * @property-read string|null $currently_due_schedule_entry_id The schedule entry that the next online payment applies to. Omitted when there is no schedule or no eligible entry due now.
 * @property-read string|null $customer_id Customer billed by this invoice. Absent when the invoice has no customer.
 * @property-read string|null $due_date Calendar due date in YYYY-MM-DD format, interpreted in timezone (UTC when absent). The outstanding balance becomes overdue only after this date ends. Automatic collection runs at the later of issue and the start of this date. With payment terms, issue computes this date from issued_at. Absent when there is no due date.
 * @property-read string|null $footer Fine print at the bottom of the invoice and PDF. It cannot change after issue. `null` when unset.
 * @property-read string $invoice_id Flint invoice ID.
 * @property-read string|null $invoice_number Sequential document number assigned when the invoice is issued. Numbering is per merchant, with test and live mode numbered independently.
 * @property-read bool $is_overdue Whether the invoice is open or partially_paid and past due with a balance remaining. Without schedule_entries, the due_date has ended in timezone (UTC when absent) and outstanding_money is above zero; with them, at least one entry is overdue. Computed when the invoice is read.
 * @property-read list<\Flint\Model\InvoiceDocumentRow>|null $issue_rows The rows of the invoice's totals as issued, in display order. Rows where `is_informational` is `false` sum to `pricing_amounts.total_money`. A closing `total` row is informational and states that sum. Show the rows in order without merging or summing them. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET /v1/me/invoices` omits it.
 * @property-read string|null $issued_at When the invoice was issued. Absent on a draft.
 * @property-read \Flint\Model\BuyerPaymentErrorSummary|null $last_payment_error Why the latest automatic card payment for the current invoice balance or installment failed, in the same shape as a payment attempt's `last_payment_error`. Omitted while another payment is resolving, when the payment is no longer due, or when a later attempt supersedes the failure. Returned by `GET /v1/me/invoices/{invoice_id}`.
 * @property-read list<\Flint\Model\BuyerInvoiceLateFee> $late_fees Late fees assessed on this invoice, each with its paid, waived, written-off, and outstanding amounts. settlement_amounts.late_fee_money is their assessed total minus waivers.
 * @property-read string|null $memo Message to the customer, printed on the invoice and PDF. It cannot change after issue. `null` when unset.
 * @property-read \Flint\Model\Image|null $merchant_icon The merchant's square icon, shown in browser tabs and compact headers. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET /v1/me/invoices` omits it.
 * @property-read string $merchant_id Merchant that owns this invoice.
 * @property-read \Flint\Model\Image|null $merchant_logo The merchant's logo. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET /v1/me/invoices` omits it.
 * @property-read \Flint\Model\CheckoutMerchantSupport|null $merchant_support How the buyer can reach the merchant: the support email, phone, and URL the merchant set. Omitted when the merchant set none. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET /v1/me/invoices` omits it.
 * @property-read string $order_id The order this invoice bills. Every invoice has one; quick pay creates it.
 * @property-read string|null $paid_at When the invoice most recently became paid. Cleared when status leaves paid and set again on a later paid transition.
 * @property-read \Flint\Model\InvoicePaymentOptionCostComparison|null $payment_option_cost_comparison A payment option that costs the merchant less to accept for this invoice, with the estimated savings. Present when the invoice's payment policy turns on `show_cost_comparison` and Flint can compare the options. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET /v1/me/invoices` omits it.
 * @property-read list<'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'|string>|null $payment_options Ways the buyer can pay this invoice online, including when the next scheduled payment becomes due. Ineligible methods are omitted. Check buyer_actions to see whether the buyer can pay now. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET /v1/me/invoices` omits it.
 * @property-read \Flint\Model\InvoicePaymentTermsSnapshot|null $payment_terms_snapshot The payment term captured on the draft, with its due date rule and late fee policy. Later changes to the payment term don't affect this invoice.
 * @property-read string|null $placing_checkout_session_id The checkout session whose buyer placed this invoice's order on account. Null when you created the invoice yourself.
 * @property-read string|null $po_number The buyer's purchase order number, printed on the invoice and PDF. It cannot change after issue. `null` when unset.
 * @property-read \Flint\Model\PricingAmounts $pricing_amounts The invoice pricing totals, frozen at issue. A draft previews the backing order. total_money excludes late fees, which are in settlement_amounts.late_fee_money.
 * @property-read string|null $recipient_email Where Flint emails the invoice and its reminders. Email delivery requires it at issue. `null` when unset.
 * @property-read string|null $reference Your reference for the invoice, printed on the invoice and PDF. The buyer's purchase order number goes in po_number. It cannot change after issue. `null` when unset.
 * @property-read 'none'|'partially_refunded'|'refunded'|string $refund_status How much of the collected money has been refunded. It doesn't change status.
 * @property-read \Flint\Model\Address|null $remit_to_address Where the buyer sends offline payments, shown on the invoice. Defaults to the invoice settings remit-to address.
 * @property-read list<\Flint\Model\InvoiceScheduleEntry> $schedule_entries The payment schedule, in schedule order. Always [] when the invoice has no schedule and is collected in one balance.
 * @property-read string|null $scheduled_issue_at When Flint will issue and deliver this draft. `null` when no issue is scheduled. Cleared when the draft is issued or voided, or when you send null.
 * @property-read string|null $service_date The calendar date of the billed service, in YYYY-MM-DD format. The invoice and PDF print it as written, without timezone conversion. `null` when unset.
 * @property-read \Flint\Model\InvoiceSettlementAmounts $settlement_amounts Payments, refunds, write-offs, allocated credit notes, late fees, and the remaining invoice balance. The remaining balance equals pricing_amounts.total_money plus late_fee_money, minus paid_money, credited_money, and written_off_money, floored at zero. It is 0 on paid, credited, uncollectible, and voided invoices, and equals the invoice price on a draft. Refunds and card chargebacks don't change it. Lost bank returns reopen the balance.
 * @property-read bool|null $show_flint_mark Whether Flint's hosted pages show the Powered by Flint mark for this merchant. `false` when the merchant's agreement with Flint removes it. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET /v1/me/invoices` omits it.
 * @property-read \Flint\Model\BuyerInvoiceSnapshot|null $snapshot The billing content of the invoice: line items, discounts, charges, tip, and tax, frozen at issue.
 * @property-read 'open'|'partially_paid'|'paid'|'voided'|'uncollectible'|'credited'|string $status Current invoice status. paid and credited close the current balance and can reopen to open or partially_paid after a payment or credit allocation reversal; invoice.reopened reports that change. An uncollectible invoice accepts manual recovery payments and becomes paid when fully recovered; reversals restore the write-off. voided is final. Refunds change refund_status without reopening the balance. An ACH bank return reverses paid_money and reopens the balance. A lost card chargeback leaves paid_money, the balance, and status unchanged; collecting it again requires a new invoice.
 * @property-read string|null $subscription_id The subscription the backing order belongs to, copied when the draft is created and never changed. `null` when the order isn't part of a subscription.
 * @property-read \Flint\Model\CheckoutTheme|null $theme The theme Flint's hosted invoice page renders with, from your branding settings. It omits `header_style`. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET /v1/me/invoices` omits it.
 * @property-read string|null $timezone IANA time zone snapshot for invoice due dates, reminders, and late fee calendar days. Taken from the merchant's timezone when the draft is written, or UTC when unset. Later merchant changes do not alter this invoice's calendar.
 * @property-read string $updated_at When the invoice last changed.
 * @property-read int $version Current invoice version. Send this as expected_version when updating the draft.
 * @property-read string|null $viewed_at When the buyer first opened the invoice through its hosted invoice link. Recorded on a best-effort basis.
 * @property-read string|null $voided_at When the invoice was voided.
 */
class BuyerInvoice extends \Flint\FlintObject
{
    protected const FIELDS = ['active_payment_attempt', 'automatic_collection_status', 'balance_rows', 'buyer_actions', 'cc_emails', 'closed_at', 'collection_block_status', 'collection_mode', 'created_at', 'currently_due_schedule_entry_id', 'customer_id', 'due_date', 'footer', 'invoice_id', 'invoice_number', 'is_overdue', 'issue_rows', 'issued_at', 'last_payment_error', 'late_fees', 'memo', 'merchant_icon', 'merchant_id', 'merchant_logo', 'merchant_support', 'order_id', 'paid_at', 'payment_option_cost_comparison', 'payment_options', 'payment_terms_snapshot', 'placing_checkout_session_id', 'po_number', 'pricing_amounts', 'recipient_email', 'reference', 'refund_status', 'remit_to_address', 'schedule_entries', 'scheduled_issue_at', 'service_date', 'settlement_amounts', 'show_flint_mark', 'snapshot', 'status', 'subscription_id', 'theme', 'timezone', 'updated_at', 'version', 'viewed_at', 'voided_at'];
    protected const TYPES = [
        'active_payment_attempt' => \Flint\Model\BuyerInvoicePaymentAttempt::class,
        'balance_rows' => [\Flint\Model\InvoiceDocumentRow::class],
        'buyer_actions' => [\Flint\Model\BuyerAction::class],
        'issue_rows' => [\Flint\Model\InvoiceDocumentRow::class],
        'last_payment_error' => \Flint\Model\BuyerPaymentErrorSummary::class,
        'late_fees' => [\Flint\Model\BuyerInvoiceLateFee::class],
        'merchant_icon' => \Flint\Model\Image::class,
        'merchant_logo' => \Flint\Model\Image::class,
        'merchant_support' => \Flint\Model\CheckoutMerchantSupport::class,
        'payment_option_cost_comparison' => \Flint\Model\InvoicePaymentOptionCostComparison::class,
        'payment_terms_snapshot' => \Flint\Model\InvoicePaymentTermsSnapshot::class,
        'pricing_amounts' => \Flint\Model\PricingAmounts::class,
        'remit_to_address' => \Flint\Model\Address::class,
        'schedule_entries' => [\Flint\Model\InvoiceScheduleEntry::class],
        'settlement_amounts' => \Flint\Model\InvoiceSettlementAmounts::class,
        'snapshot' => \Flint\Model\BuyerInvoiceSnapshot::class,
        'theme' => \Flint\Model\CheckoutTheme::class,
    ] + parent::TYPES;
}
