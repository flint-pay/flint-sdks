<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\QuoteAcceptance|null $acceptance The recorded acceptance. Omitted until accepted.
 * @property-read \Flint\Model\Money $additive_tax_money Tax added to the quoted prices.
 * @property-read string|null $buyer_note Null when unset.
 * @property-read list<string> $cc_emails Copy addresses supplied by the seller. Changing customers preserves them unless this field is sent.
 * @property-read \Flint\Model\QuoteChangeRequest|null $change_request The current request to revise the offer. Omitted when there is no open request.
 * @property-read \Flint\Model\Money $charge_money Total of the charges before tax.
 * @property-read list<\Flint\Model\QuoteCharge> $charges Owned members replaced through PATCH on the quote.
 * @property-read \Flint\Model\QuoteCollectionBuyerInitiated|\Flint\Model\QuoteCollectionExternal $collection How payment will be collected on the resulting invoice.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read \Flint\Model\ExpandedCustomerSummary|null $customer Customer summary supplied by expansion. Null when expanded and unavailable.
 * @property-read string|null $customer_id Null when unset.
 * @property-read \Flint\Model\QuoteDecline|null $decline The recorded decline. Omitted when there is no current decline.
 * @property-read \Flint\Model\QuoteDeliveryDestination|null $delivery_destination Address and recipient supplied by the seller. Changing customers preserves it unless this field is sent. Null when unset.
 * @property-read 'email'|'caller_managed'|string|null $delivery_mode How the quote was delivered. Omitted before the first send.
 * @property-read 'included'|'billed_separately'|null|string|null $delivery_terms How delivery is priced. Null when a charge prices delivery or no goods ship or are delivered.
 * @property-read \Flint\Model\Money $discount_money Total discount applied.
 * @property-read list<\Flint\Model\QuoteDiscount> $discounts Owned members replaced through PATCH on the quote.
 * @property-read string|null $expires_at When the offer expires. Null when a draft has no explicit expiry.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system. Null when unset.
 * @property-read string|null $footer Null when unset.
 * @property-read bool $has_unsent_changes Whether edited terms differ from the revision shown to the buyer.
 * @property-read \Flint\Model\Money $inclusive_tax_money Tax already included in the quoted prices.
 * @property-read string|null $internal_note Null when unset.
 * @property-read \Flint\Model\InventoryRoutingSource|null $inventory_routing_source Null when unset.
 * @property-read \Flint\Model\ExpandedInvoiceSummary|null $invoice Issued invoice summary. Returned only with expand=invoice. Present only when `expand` includes `invoice`; `null` when expanded and there is no related invoice.
 * @property-read string|null $invoice_id Invoice created at acceptance. Absent until accepted.
 * @property-read \Flint\Model\QuoteLeadTime|null $lead_time Null when unset.
 * @property-read list<\Flint\Model\QuoteLineItem> $line_items Owned members replaced through PATCH on the quote.
 * @property-read string|null $memo Null when unset.
 * @property-read array<string, string> $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read string|null $order_id Order created at acceptance. Absent until accepted.
 * @property-read \Flint\Model\InvoicePaymentDueDate|\Flint\Model\InvoicePaymentDueNone|\Flint\Model\InvoicePaymentDuePaymentTerms $payment_due How the invoice's due date is set.
 * @property-read \Flint\Model\InvoicePaymentTermsSnapshot|null $payment_terms_snapshot The payment term captured on this quote's working content. Omitted when the quote has no payment term. The buyer sees the snapshot on the sent revision until you send an update.
 * @property-read string|null $po_number Null when unset.
 * @property-read string|null $public_url Buyer link, present while it works. Webhooks and replays by another credential omit it. The original caller can recover the active link by replaying within 24 hours.
 * @property-read string $quote_id Quote ID.
 * @property-read string|null $quote_number Number assigned at the first send. Omitted before send.
 * @property-read string|null $quote_revision_id Revision shown to the buyer. Absent before the first send.
 * @property-read string|null $recipient_email Address for the quote email. Null when unset.
 * @property-read string|null $reference Null when unset.
 * @property-read int $revision_count Number of frozen revisions. Zero before the first send.
 * @property-read list<\Flint\Model\QuoteScheduleEntry> $schedule_entries Owned members replaced through PATCH on the quote.
 * @property-read string|null $sent_at RFC3339 timestamp.
 * @property-read 'draft'|'open'|'changes_requested'|'declined'|'accepted'|'expired'|'canceled'|string $status The quote's current lifecycle state.
 * @property-read \Flint\Model\Money $subtotal_money Price before discounts, charges, and additive tax.
 * @property-read list<'send'|'cancel'|'request_changes'|'decline'|'accept'|string> $supported_actions Lifecycle actions available on this quote. Empty when none are available.
 * @property-read \Flint\Model\QuoteTax|null $tax Tax inputs sent with the quote. Null when unset.
 * @property-read list<\Flint\Model\QuoteTaxBreakdownFlatAmount|\Flint\Model\QuoteTaxBreakdownPercentage> $tax_breakdowns Tax rows in stable order. Empty when no tax applies.
 * @property-read \Flint\Model\Money $tax_money Total tax included in the price or added to it.
 * @property-read string $timezone The store's time zone when the draft was last priced, or UTC if unset. The first send freezes it for all revisions. Uses an IANA time zone name.
 * @property-read \Flint\Model\Money $total_money Amount after applicable discounts, charges, and tax.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 * @property-read string|null $viewed_at RFC3339 timestamp.
 */
class Quote extends \Flint\FlintObject
{
    protected const FIELDS = ['acceptance', 'additive_tax_money', 'buyer_note', 'cc_emails', 'change_request', 'charge_money', 'charges', 'collection', 'created_at', 'customer', 'customer_id', 'decline', 'delivery_destination', 'delivery_mode', 'delivery_terms', 'discount_money', 'discounts', 'expires_at', 'external_reference_id', 'footer', 'has_unsent_changes', 'inclusive_tax_money', 'internal_note', 'inventory_routing_source', 'invoice', 'invoice_id', 'lead_time', 'line_items', 'memo', 'metadata', 'order_id', 'payment_due', 'payment_terms_snapshot', 'po_number', 'public_url', 'quote_id', 'quote_number', 'quote_revision_id', 'recipient_email', 'reference', 'revision_count', 'schedule_entries', 'sent_at', 'status', 'subtotal_money', 'supported_actions', 'tax', 'tax_breakdowns', 'tax_money', 'timezone', 'total_money', 'updated_at', 'version', 'viewed_at'];
    protected const TYPES = [
        'acceptance' => \Flint\Model\QuoteAcceptance::class,
        'additive_tax_money' => \Flint\Model\Money::class,
        'change_request' => \Flint\Model\QuoteChangeRequest::class,
        'charge_money' => \Flint\Model\Money::class,
        'charges' => [\Flint\Model\QuoteCharge::class],
        'collection' => ['mode' => ['buyer_initiated' => \Flint\Model\QuoteCollectionBuyerInitiated::class, 'external' => \Flint\Model\QuoteCollectionExternal::class]],
        'customer' => \Flint\Model\ExpandedCustomerSummary::class,
        'decline' => \Flint\Model\QuoteDecline::class,
        'delivery_destination' => \Flint\Model\QuoteDeliveryDestination::class,
        'discount_money' => \Flint\Model\Money::class,
        'discounts' => [\Flint\Model\QuoteDiscount::class],
        'inclusive_tax_money' => \Flint\Model\Money::class,
        'inventory_routing_source' => \Flint\Model\InventoryRoutingSource::class,
        'invoice' => \Flint\Model\ExpandedInvoiceSummary::class,
        'lead_time' => \Flint\Model\QuoteLeadTime::class,
        'line_items' => [\Flint\Model\QuoteLineItem::class],
        'metadata' => ['*' => null],
        'payment_due' => ['type' => ['date' => \Flint\Model\InvoicePaymentDueDate::class, 'none' => \Flint\Model\InvoicePaymentDueNone::class, 'payment_terms' => \Flint\Model\InvoicePaymentDuePaymentTerms::class]],
        'payment_terms_snapshot' => \Flint\Model\InvoicePaymentTermsSnapshot::class,
        'schedule_entries' => [\Flint\Model\QuoteScheduleEntry::class],
        'subtotal_money' => \Flint\Model\Money::class,
        'tax' => \Flint\Model\QuoteTax::class,
        'tax_breakdowns' => [['calculation_type' => ['flat_amount' => \Flint\Model\QuoteTaxBreakdownFlatAmount::class, 'percentage' => \Flint\Model\QuoteTaxBreakdownPercentage::class]]],
        'tax_money' => \Flint\Model\Money::class,
        'total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
