<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $calculation_type
 * @property-read string $credit_note_line_item_id
 * @property-read CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountFlatMoney $flat_money
 * @property-read string $invoice_tax_breakdown_id
 * @property-read CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountJurisdiction $jurisdiction
 * @property-read ?float $percent
 * @property-read string $price_mode
 * @property-read CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountTaxMoney $tax_money
 * @property-read string $tax_type
 * @property-read string $taxability_reason
 * @property-read CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountTaxableMoney $taxable_money
 * Presence-aware response; omitted optional fields return null. */
final class CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmount extends Model {
    /** @param array{'calculation_type': string, 'credit_note_line_item_id': string, 'flat_money': mixed, 'invoice_tax_breakdown_id': string, 'jurisdiction': mixed, 'percent'?: float, 'price_mode': string, 'tax_money': mixed, 'tax_type': string, 'taxability_reason': string, 'taxable_money': mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmount')); }
    /** How the invoice calculated this tax, using a percentage rate or a fixed amount. Value enum: "flat_amount".
     * @return string
     */
    public function getCalculationType(): string { return $this->get('calculation_type'); }
    public function hasCalculationType(): bool { return $this->has('calculation_type'); }
    /** The corrected line in this credit note's line_items.
     * @return string
     */
    public function getCreditNoteLineItemId(): string { return $this->get('credit_note_line_item_id'); }
    public function hasCreditNoteLineItemId(): bool { return $this->has('credit_note_line_item_id'); }
    /** The flat rate on the source invoice. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountFlatMoney
     */
    public function getFlatMoney(): CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountFlatMoney { return $this->get('flat_money'); }
    public function hasFlatMoney(): bool { return $this->has('flat_money'); }
    /** The source tax_breakdown_id in the invoice snapshot.
     * @return string
     */
    public function getInvoiceTaxBreakdownId(): string { return $this->get('invoice_tax_breakdown_id'); }
    public function hasInvoiceTaxBreakdownId(): bool { return $this->has('invoice_tax_breakdown_id'); }
    /** The taxing authority that collected the tax on the invoice. A taxing jurisdiction with its level, such as state or city, name, state, and country.
     * @return CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountJurisdiction
     */
    public function getJurisdiction(): CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountJurisdiction { return $this->get('jurisdiction'); }
    public function hasJurisdiction(): bool { return $this->has('jurisdiction'); }
    /** The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. minimum: 0. maximum: 100. multipleOf: 0.0001.
     * @return ?float
     */
    public function getPercent(): ?float { return $this->get('percent'); }
    public function hasPercent(): bool { return $this->has('percent'); }
    /** Whether the invoice price already included the tax. Value enum: "additive", "inclusive".
     * @return string
     */
    public function getPriceMode(): string { return $this->get('price_mode'); }
    public function hasPriceMode(): bool { return $this->has('price_mode'); }
    /** The tax amount credited by this row in the invoice currency. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountTaxMoney
     */
    public function getTaxMoney(): CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountTaxMoney { return $this->get('tax_money'); }
    public function hasTaxMoney(): bool { return $this->has('tax_money'); }
    /** The kind of tax credited by this row. Value enum: "sales_tax", "use_tax", "retail_delivery_fee", "vat", "gst", "hst", "pst", "qst", "none".
     * @return string
     */
    public function getTaxType(): string { return $this->get('tax_type'); }
    public function hasTaxType(): bool { return $this->has('tax_type'); }
    /** Why the source invoice charged tax at this rate or charged no tax. Value enum: "standard_rated", "not_taxable", "customer_exempt", "tax_disabled", "location_required", "calculation_incomplete", "reverse_charge", "not_collecting", "not_supported", "not_subject_to_tax".
     * @return string
     */
    public function getTaxabilityReason(): string { return $this->get('taxability_reason'); }
    public function hasTaxabilityReason(): bool { return $this->has('taxability_reason'); }
    /** The taxable amount credited by this row in the invoice currency. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountTaxableMoney
     */
    public function getTaxableMoney(): CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountTaxableMoney { return $this->get('taxable_money'); }
    public function hasTaxableMoney(): bool { return $this->has('taxable_money'); }
}
