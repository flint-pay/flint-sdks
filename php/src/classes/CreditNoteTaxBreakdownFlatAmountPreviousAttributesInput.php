<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $calculation_type
 * @property-read string|null $credit_note_line_item_id
 * @property-read MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null $flat_money
 * @property-read string|null $invoice_tax_breakdown_id
 * @property-read TaxJurisdictionPreviousAttributesInput|array<array-key, mixed>|\stdClass|null $jurisdiction
 * @property-read int|float|null $percent
 * @property-read string|null $price_mode
 * @property-read MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null $tax_money
 * @property-read string|null $tax_type
 * @property-read string|null $taxability_reason
 * @property-read MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null $taxable_money
 * Presence-aware input; omitted fields throw when accessed. */
final class CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput extends Model {
    /** @param array{'calculation_type'?: string|null, 'credit_note_line_item_id'?: string|null, 'flat_money'?: MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'invoice_tax_breakdown_id'?: string|null, 'jurisdiction'?: TaxJurisdictionPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'percent'?: int|float|null, 'price_mode'?: string|null, 'tax_money'?: MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'tax_type'?: string|null, 'taxability_reason'?: string|null, 'taxable_money'?: MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput')); }
    /** How the invoice calculated this tax, using a percentage rate or a fixed amount. Value enum: "flat_amount". anyOf[1] (Value): string. How the invoice calculated this tax, using a percentage rate or a fixed amount. Value enum: "flat_amount". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When calculation_type is omitted; use hasCalculationType() or valueOrDefault().
     */
    public function getCalculationType(): mixed { return $this->get('calculation_type'); }
    public function hasCalculationType(): bool { return $this->has('calculation_type'); }
    /** The corrected line in this credit note's line_items. anyOf[1] (Value): string. The corrected line in this credit note's line_items. Example: "cnli_01KEZF7C006N101PGMWKNHFD1J". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When credit_note_line_item_id is omitted; use hasCreditNoteLineItemId() or valueOrDefault().
     */
    public function getCreditNoteLineItemId(): mixed { return $this->get('credit_note_line_item_id'); }
    public function hasCreditNoteLineItemId(): bool { return $this->has('credit_note_line_item_id'); }
    /** The flat rate on the source invoice. anyOf[1] (Value): {@see MoneyValuePreviousAttributesInput}. anyOf[2] (Value): null.
     * @return MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null
     * @throws SdkError When flat_money is omitted; use hasFlatMoney() or valueOrDefault().
     */
    public function getFlatMoney(): mixed { return $this->get('flat_money'); }
    public function hasFlatMoney(): bool { return $this->has('flat_money'); }
    /** The source tax_breakdown_id in the invoice snapshot. anyOf[1] (Value): string. The source tax_breakdown_id in the invoice snapshot. Example: "txb_01KEZF7C00SHMN8QWCA8PT1HSB". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When invoice_tax_breakdown_id is omitted; use hasInvoiceTaxBreakdownId() or valueOrDefault().
     */
    public function getInvoiceTaxBreakdownId(): mixed { return $this->get('invoice_tax_breakdown_id'); }
    public function hasInvoiceTaxBreakdownId(): bool { return $this->has('invoice_tax_breakdown_id'); }
    /** The taxing authority that collected the tax on the invoice. anyOf[1] (Value): {@see TaxJurisdictionPreviousAttributesInput}. anyOf[2] (Value): null.
     * @return TaxJurisdictionPreviousAttributesInput|array<array-key, mixed>|\stdClass|null
     * @throws SdkError When jurisdiction is omitted; use hasJurisdiction() or valueOrDefault().
     */
    public function getJurisdiction(): mixed { return $this->get('jurisdiction'); }
    public function hasJurisdiction(): bool { return $this->has('jurisdiction'); }
    /** The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. anyOf[1] (Value): number. The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. minimum: 0. maximum: 100. multipleOf: 0.0001. anyOf[2] (Value): null.
     * @return int|float|null
     * @throws SdkError When percent is omitted; use hasPercent() or valueOrDefault().
     */
    public function getPercent(): mixed { return $this->get('percent'); }
    public function hasPercent(): bool { return $this->has('percent'); }
    /** Whether the invoice price already included the tax. Value enum: "additive", "inclusive". anyOf[1] (Value): string. Whether the invoice price already included the tax. Value enum: "additive", "inclusive". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When price_mode is omitted; use hasPriceMode() or valueOrDefault().
     */
    public function getPriceMode(): mixed { return $this->get('price_mode'); }
    public function hasPriceMode(): bool { return $this->has('price_mode'); }
    /** The tax amount credited by this row in the invoice currency. anyOf[1] (Value): {@see MoneyValuePreviousAttributesInput}. anyOf[2] (Value): null.
     * @return MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null
     * @throws SdkError When tax_money is omitted; use hasTaxMoney() or valueOrDefault().
     */
    public function getTaxMoney(): mixed { return $this->get('tax_money'); }
    public function hasTaxMoney(): bool { return $this->has('tax_money'); }
    /** The kind of tax credited by this row. Value enum: "sales_tax", "use_tax", "retail_delivery_fee", "vat", "gst", "hst", "pst", "qst", "none". anyOf[1] (Value): string. The kind of tax credited by this row. Value enum: "sales_tax", "use_tax", "retail_delivery_fee", "vat", "gst", "hst", "pst", "qst", "none". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When tax_type is omitted; use hasTaxType() or valueOrDefault().
     */
    public function getTaxType(): mixed { return $this->get('tax_type'); }
    public function hasTaxType(): bool { return $this->has('tax_type'); }
    /** Why the source invoice charged tax at this rate or charged no tax. Value enum: "standard_rated", "not_taxable", "customer_exempt", "tax_disabled", "location_required", "calculation_incomplete", "reverse_charge", "not_collecting", "not_supported", "not_subject_to_tax". anyOf[1] (Value): string. Why the source invoice charged tax at this rate or charged no tax. Value enum: "standard_rated", "not_taxable", "customer_exempt", "tax_disabled", "location_required", "calculation_incomplete", "reverse_charge", "not_collecting", "not_supported", "not_subject_to_tax". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When taxability_reason is omitted; use hasTaxabilityReason() or valueOrDefault().
     */
    public function getTaxabilityReason(): mixed { return $this->get('taxability_reason'); }
    public function hasTaxabilityReason(): bool { return $this->has('taxability_reason'); }
    /** The taxable amount credited by this row in the invoice currency. anyOf[1] (Value): {@see MoneyValuePreviousAttributesInput}. anyOf[2] (Value): null.
     * @return MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null
     * @throws SdkError When taxable_money is omitted; use hasTaxableMoney() or valueOrDefault().
     */
    public function getTaxableMoney(): mixed { return $this->get('taxable_money'); }
    public function hasTaxableMoney(): bool { return $this->has('taxable_money'); }
}
