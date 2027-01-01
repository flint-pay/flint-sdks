<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'flint_sends'|'merchant_sends'|string|null $dunning Who sends the buyer emails when a subscription becomes past due or a payment retry fails. When you send them, use the `subscription.past_due` and `subscription_payment_retry.failed` webhook events.
 * @property-read 'flint_sends'|'merchant_sends'|string|null $fulfillment_updates Who sends the buyer updates when a fulfillment, shipment, or package changes, and when a paid line's `expected_ship_date` changes. When you send them, use the `fulfillment.*`, `shipment.*`, and `package.*` webhook events, and `order.updated` for ship date changes.
 * @property-read 'flint_sends'|'merchant_sends'|string|null $invoices Who sends quote and invoice emails, reminders, late fee notices, credit note emails, and failed bank debit notices for invoice payments. Explicit email issue and scheduling require flint_sends. When you send these emails, use invoice.*, invoice_delivery_attempt.*, and invoice_payment_attempt.* webhook events.
 * @property-read 'flint_sends'|'merchant_sends'|string|null $order_receipts Who sends payment and refund receipts for orders, invoices, and payments without an order, plus failed bank debit notices for orders. When you send them, use order.paid (or payment_intent.succeeded for payments without an order), refund.succeeded, and refund.partially_succeeded. For failed bank debits on orders, use payment_intent.payment_failed.
 * @property-read 'flint_sends'|'merchant_sends'|string|null $returns Who sends the buyer emails as a return is created, decided, canceled, reopened, or completed. When you send them, use the `return.*` webhook events.
 * @property-read 'flint_sends'|'merchant_sends'|string|null $subscription_lifecycle Who sends the buyer emails when a subscription is created, activated, paused, resumed, canceled, or changes plan, and for its trial ending and skipped cycles. When you send them, use the `subscription.*` webhook events.
 */
class CustomerEmailDeliverySettings extends \Flint\FlintObject
{
    protected const FIELDS = ['dunning', 'fulfillment_updates', 'invoices', 'order_receipts', 'returns', 'subscription_lifecycle'];
}
