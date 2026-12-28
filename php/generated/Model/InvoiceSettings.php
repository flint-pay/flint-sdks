<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\InvoiceAutopayRetryPolicy|null $autopay_retry_policy Replaced as a whole: send every field you want to keep.
 * @property-read string|null $credit_note_number_prefix Up to 12 ASCII letters, digits, underscores, or hyphens. Counted before normalization.
 * @property-read 'buyer_initiated'|'automatic'|'external'|string|null $default_collection_mode How new invoices that ask for `merchant_default` collection are collected. Defaults to `buyer_initiated`.
 * @property-read string|null $default_footer Limited to 4096 characters (Unicode code points), counted before normalization.
 * @property-read string|null $default_invoice_payment_term_id ID of the invoice payment term that applies to your invoices created with `payment_due.type` set to `merchant_default`.
 * @property-read string|null $default_memo Limited to 4096 characters (Unicode code points), counted before normalization.
 * @property-read string|null $invoice_number_prefix Up to 12 ASCII letters, digits, underscores, or hyphens. Counted before normalization.
 * @property-read \Flint\Model\InvoicePaymentPolicy|null $payment_policy Replaced as a whole: send every field you want to keep.
 * @property-read \Flint\Model\InvoiceReminderPolicy|null $reminder_policy Replaced as a whole: send every field you want to keep.
 * @property-read \Flint\Model\Address|null $remit_to_address Replaced as a whole: send every field you want to keep.
 * @property-read string|null $reply_to_email Limited to 255 characters (Unicode code points), counted before normalization.
 */
class InvoiceSettings extends \Flint\FlintObject
{
    protected const FIELDS = ['autopay_retry_policy', 'credit_note_number_prefix', 'default_collection_mode', 'default_footer', 'default_invoice_payment_term_id', 'default_memo', 'invoice_number_prefix', 'payment_policy', 'reminder_policy', 'remit_to_address', 'reply_to_email'];
    protected const TYPES = [
        'autopay_retry_policy' => \Flint\Model\InvoiceAutopayRetryPolicy::class,
        'payment_policy' => \Flint\Model\InvoicePaymentPolicy::class,
        'reminder_policy' => \Flint\Model\InvoiceReminderPolicy::class,
        'remit_to_address' => \Flint\Model\Address::class,
    ] + parent::TYPES;
}
