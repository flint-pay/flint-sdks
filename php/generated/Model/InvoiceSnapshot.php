<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Address|null $billing_address Billing address captured on the invoice. Kept after the customer is deleted, because an issued invoice must keep it.
 * @property-read string|null $buyer_note The backing order's buyer note, captured on the invoice.
 * @property-read \Flint\Model\TaxIdentity|null $buyer_tax_identity Buyer tax identity for this invoice. Drafts preview the customer's current identity. Issue freezes the identity, which later profile edits and customer deletion preserve. `null` when no buyer tax identity is available, including after customer deletion while the invoice is a draft.
 * @property-read list<\Flint\Model\OrderCharge>|null $charges The backing order's service charges, frozen at issue.
 * @property-read string|null $customer_display_name Buyer name captured on the invoice. Kept after the customer is deleted, because an issued invoice must keep it.
 * @property-read string|null $customer_email Buyer email captured on the invoice.
 * @property-read list<\Flint\Model\InvoiceDiscount>|null $discounts The discounts applied to the backing order, frozen at issue.
 * @property-read string|null $internal_note The backing order's internal note, captured on the invoice. Merchant reads only; buyer reads leave it out.
 * @property-read list<\Flint\Model\InvoiceLineItem>|null $line_items The billed line items, frozen at issue. A draft previews the backing order's lines.
 * @property-read string|null $merchant_display_name Your business name as shown on the invoice. A draft shows your current name; issue freezes it.
 * @property-read \Flint\Model\InvoiceTip|null $requested_tip The tip requested on the backing order, frozen at issue. Absent when none was requested.
 * @property-read \Flint\Model\TaxIdentity|null $seller_tax_identity Identity frozen on the source invoice at issue. Later profile edits do not change this document. `null` when no seller tax identity was captured.
 * @property-read list<\Flint\Model\TaxBreakdownFlatAmount|\Flint\Model\TaxBreakdownPercentage> $tax_breakdowns Tax jurisdiction rows for this invoice. A draft previews the backing order's current rows; issue freezes them, and the API, hosted invoice, and PDF share the frozen rows. External tax produces these rows, and so does automatic tax outside the US, one per national or provincial tax. US automatic tax doesn't, so a US automatic-tax invoice reports its tax in pricing_amounts and each line's tax_money. On a newly issued external-tax invoice, rows sum to Invoice.pricing_amounts.tax_money, and rows with price_mode inclusive sum to Invoice.pricing_amounts.inclusive_tax_money. A row's order_line_item_id matches the same field on InvoiceLineItem; order_charge_id names a charge in charges. Always [] when no tax rows apply. Some older external-tax invoices have no frozen rows.
 * @property-read list<\Flint\Model\TaxCurrencyConversion> $tax_currency_conversions VAT stated in the currency of the country that charges it, one entry per currency, frozen at issue. EU member states require their national currency and the UK requires sterling. Each entry gives the converted VAT, the converted taxable amount, and the rate with its source and date. Present for VAT above zero charged by an EU member state or the UK; always [] otherwise, including reverse charge, invoices in that currency already, and invoices issued before conversions were recorded. The invoice PDF prints the same figures.
 * @property-read \Flint\Model\OrderTaxExemption|null $tax_exemption Exemption assessment captured on this invoice. A draft previews the backing order's assessment; issue freezes it. Omitted when no assessment was recorded, including on older invoices. Buyer views omit evidence_reference. An exemption and a reverse charge never apply to the same invoice: when an exemption applies, Flint calculates no tax, so tax_reverse_charge is null.
 * @property-read \Flint\Model\TaxReverseCharge|null $tax_reverse_charge The order's reverse charge, frozen when the invoice is issued: the buyer accounts for the tax, and documents print "Reverse charge" with the buyer's tax ID. `null` when no reverse charge applies, including when an exemption applies: Flint calculates no tax for an exempt sale, so the two never appear on the same invoice. Drafts preview the order's current value.
 */
class InvoiceSnapshot extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_address', 'buyer_note', 'buyer_tax_identity', 'charges', 'customer_display_name', 'customer_email', 'discounts', 'internal_note', 'line_items', 'merchant_display_name', 'requested_tip', 'seller_tax_identity', 'tax_breakdowns', 'tax_currency_conversions', 'tax_exemption', 'tax_reverse_charge'];
    protected const TYPES = [
        'billing_address' => \Flint\Model\Address::class,
        'buyer_tax_identity' => \Flint\Model\TaxIdentity::class,
        'charges' => [\Flint\Model\OrderCharge::class],
        'discounts' => [\Flint\Model\InvoiceDiscount::class],
        'line_items' => [\Flint\Model\InvoiceLineItem::class],
        'requested_tip' => \Flint\Model\InvoiceTip::class,
        'seller_tax_identity' => \Flint\Model\TaxIdentity::class,
        'tax_breakdowns' => [['calculation_type' => ['flat_amount' => \Flint\Model\TaxBreakdownFlatAmount::class, 'percentage' => \Flint\Model\TaxBreakdownPercentage::class]]],
        'tax_currency_conversions' => [\Flint\Model\TaxCurrencyConversion::class],
        'tax_exemption' => \Flint\Model\OrderTaxExemption::class,
        'tax_reverse_charge' => \Flint\Model\TaxReverseCharge::class,
    ] + parent::TYPES;
}
