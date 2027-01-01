<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\BuyerQuoteAcceptance|null $acceptance The recorded acceptance. Omitted until accepted.
 * @property-read \Flint\Model\Money $additive_tax_money Tax added to the quoted prices.
 * @property-read list<\Flint\Model\BuyerAction> $buyer_actions Whether the buyer can accept, request changes or decline this quote.
 * @property-read string|null $buyer_note Null when unset.
 * @property-read \Flint\Model\QuoteChangeRequest|null $change_request The current request to revise the offer. Omitted when there is no open request.
 * @property-read \Flint\Model\Money $charge_money Total of the charges before tax.
 * @property-read list<\Flint\Model\BuyerQuoteCharge> $charges Owned members replaced through PATCH on the quote.
 * @property-read 'buyer_initiated'|'external'|string $collection_mode Resolved invoice collection mode.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $customer_id Null when unset.
 * @property-read \Flint\Model\QuoteDecline|null $decline The recorded decline. Omitted when there is no current decline.
 * @property-read \Flint\Model\QuoteDeliveryDestination|null $delivery_destination Address and recipient supplied by the seller. Changing customers preserves it unless this field is sent. Null when unset.
 * @property-read string|null $delivery_statement How the seller will deliver the goods. Null when the quote has no separate delivery statement.
 * @property-read 'included'|'billed_separately'|null|string|null $delivery_terms How delivery is priced. Null when a charge prices delivery or no goods ship or are delivered.
 * @property-read \Flint\Model\Money $discount_money Total discount applied.
 * @property-read list<\Flint\Model\QuoteDiscount> $discounts Owned members replaced through PATCH on the quote.
 * @property-read string|null $expires_at When the offer expires. Null when a draft has no explicit expiry.
 * @property-read string|null $footer Null when unset.
 * @property-read \Flint\Model\Money $inclusive_tax_money Tax already included in the quoted prices.
 * @property-read string|null $invoice_id Invoice created at acceptance. Absent until accepted.
 * @property-read \Flint\Model\QuoteLeadTime|null $lead_time Null when unset.
 * @property-read list<\Flint\Model\BuyerQuoteLineItem> $line_items Owned members replaced through PATCH on the quote.
 * @property-read string|null $memo Null when unset.
 * @property-read \Flint\Model\Image|null $merchant_icon The store icon shown with the quote.
 * @property-read \Flint\Model\Image|null $merchant_logo The store logo shown with the quote.
 * @property-read string $merchant_name Store name frozen on the sent revision.
 * @property-read \Flint\Model\CheckoutMerchantSupport|null $merchant_support Ways to contact the store.
 * @property-read string|null $order_id Order created at acceptance. Absent until accepted.
 * @property-read \Flint\Model\InvoicePaymentDueDate|\Flint\Model\InvoicePaymentDueNone|\Flint\Model\InvoicePaymentDuePaymentTerms $payment_due How the invoice's due date is set.
 * @property-read list<'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'|string> $payment_options Online payment options specified for the offer. Availability is checked when the invoice is issued.
 * @property-read \Flint\Model\InvoicePaymentTermsSnapshot|null $payment_terms_snapshot The payment term captured on the sent revision, with its name, due date rule, and any late fee policy. Omitted when the revision has no payment term.
 * @property-read string|null $po_number Null when unset.
 * @property-read list<\Flint\Model\InvoiceDocumentRow> $price_rows Price summary rows in display order.
 * @property-read string $quote_id Quote ID.
 * @property-read string|null $quote_number Number assigned at the first send. Omitted before send.
 * @property-read string|null $quote_revision_id Revision shown to the buyer. Absent before the first send.
 * @property-read string|null $reference Null when unset.
 * @property-read int $revision_count Number of frozen revisions. Zero before the first send.
 * @property-read list<\Flint\Model\QuoteScheduleEntry> $schedule_entries Owned members replaced through PATCH on the quote.
 * @property-read string|null $sent_at RFC3339 timestamp.
 * @property-read bool $show_flint_mark Whether to show the Flint mark with the quote.
 * @property-read 'draft'|'open'|'changes_requested'|'declined'|'accepted'|'expired'|'canceled'|string $status The quote's current lifecycle state.
 * @property-read \Flint\Model\Money $subtotal_money Price before discounts, charges, and additive tax.
 * @property-read list<\Flint\Model\QuoteTaxBreakdownFlatAmount|\Flint\Model\QuoteTaxBreakdownPercentage> $tax_breakdowns Tax rows in stable order. Empty when no tax applies.
 * @property-read \Flint\Model\Money $tax_money Total tax included in the price or added to it.
 * @property-read \Flint\Model\CheckoutTheme|null $theme The store's checkout colors and appearance.
 * @property-read string $timezone The store's time zone when the draft was last priced, or UTC if unset. The first send freezes it for all revisions. Uses an IANA time zone name.
 * @property-read \Flint\Model\Money $total_money Amount after applicable discounts, charges, and tax.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read string|null $viewed_at RFC3339 timestamp.
 */
class BuyerQuote extends \Flint\FlintObject
{
    protected const FIELDS = ['acceptance', 'additive_tax_money', 'buyer_actions', 'buyer_note', 'change_request', 'charge_money', 'charges', 'collection_mode', 'created_at', 'customer_id', 'decline', 'delivery_destination', 'delivery_statement', 'delivery_terms', 'discount_money', 'discounts', 'expires_at', 'footer', 'inclusive_tax_money', 'invoice_id', 'lead_time', 'line_items', 'memo', 'merchant_icon', 'merchant_logo', 'merchant_name', 'merchant_support', 'order_id', 'payment_due', 'payment_options', 'payment_terms_snapshot', 'po_number', 'price_rows', 'quote_id', 'quote_number', 'quote_revision_id', 'reference', 'revision_count', 'schedule_entries', 'sent_at', 'show_flint_mark', 'status', 'subtotal_money', 'tax_breakdowns', 'tax_money', 'theme', 'timezone', 'total_money', 'updated_at', 'viewed_at'];
    protected const TYPES = [
        'acceptance' => \Flint\Model\BuyerQuoteAcceptance::class,
        'additive_tax_money' => \Flint\Model\Money::class,
        'buyer_actions' => [\Flint\Model\BuyerAction::class],
        'change_request' => \Flint\Model\QuoteChangeRequest::class,
        'charge_money' => \Flint\Model\Money::class,
        'charges' => [\Flint\Model\BuyerQuoteCharge::class],
        'decline' => \Flint\Model\QuoteDecline::class,
        'delivery_destination' => \Flint\Model\QuoteDeliveryDestination::class,
        'discount_money' => \Flint\Model\Money::class,
        'discounts' => [\Flint\Model\QuoteDiscount::class],
        'inclusive_tax_money' => \Flint\Model\Money::class,
        'lead_time' => \Flint\Model\QuoteLeadTime::class,
        'line_items' => [\Flint\Model\BuyerQuoteLineItem::class],
        'merchant_icon' => \Flint\Model\Image::class,
        'merchant_logo' => \Flint\Model\Image::class,
        'merchant_support' => \Flint\Model\CheckoutMerchantSupport::class,
        'payment_due' => ['type' => ['date' => \Flint\Model\InvoicePaymentDueDate::class, 'none' => \Flint\Model\InvoicePaymentDueNone::class, 'payment_terms' => \Flint\Model\InvoicePaymentDuePaymentTerms::class]],
        'payment_terms_snapshot' => \Flint\Model\InvoicePaymentTermsSnapshot::class,
        'price_rows' => [\Flint\Model\InvoiceDocumentRow::class],
        'schedule_entries' => [\Flint\Model\QuoteScheduleEntry::class],
        'subtotal_money' => \Flint\Model\Money::class,
        'tax_breakdowns' => [['calculation_type' => ['flat_amount' => \Flint\Model\QuoteTaxBreakdownFlatAmount::class, 'percentage' => \Flint\Model\QuoteTaxBreakdownPercentage::class]]],
        'tax_money' => \Flint\Model\Money::class,
        'theme' => \Flint\Model\CheckoutTheme::class,
        'total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
