<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<string>|null $cc_emails Addresses copied on this email. Absent when none were copied.
 * @property-read 'email'|string $channel How Flint delivered the invoice.
 * @property-read string $created_at When the attempt was created.
 * @property-read 'send'|'reminder'|'payment_request'|string $delivery_type Whether this attempt is the invoice email sent at issue or a reminder.
 * @property-read 'rejected'|'delivery_unknown'|'canceled'|string|null $failure_reason Present only when status is failed. Legacy failed attempts without a stored reason return rejected.
 * @property-read string $invoice_delivery_attempt_id Flint invoice delivery attempt ID.
 * @property-read string $invoice_id ID of the invoice this delivery attempt belongs to.
 * @property-read string|null $sent_at When the email service accepted the message. Absent until it does.
 * @property-read 'pending'|'sent'|'failed'|'suppressed'|string $status The outcome of this attempt. sent means the email service accepted the message.
 * @property-read 'merchant_managed_email'|'recipient_unsubscribed'|'sandbox_daily_limit_reached'|string|null $suppression_reason Present only when status is suppressed.
 * @property-read string|null $to_email Address the invoice was sent to. `null` when the customer was deleted.
 */
class InvoiceDeliveryAttempt extends \Flint\FlintObject
{
    protected const FIELDS = ['cc_emails', 'channel', 'created_at', 'delivery_type', 'failure_reason', 'invoice_delivery_attempt_id', 'invoice_id', 'sent_at', 'status', 'suppression_reason', 'to_email'];
}
