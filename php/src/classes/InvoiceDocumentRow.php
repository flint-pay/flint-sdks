<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read SignedMoney $amount_money
 * @property-read ?string $credit_note_number
 * @property-read bool $is_informational
 * @property-read string $kind
 * @property-read ?string $name
 * @property-read ?string $occurred_at
 * @property-read ?float $percent
 * @property-read ?string $promotion_code
 * @property-read ?string $tax_type
 * @property-read ?string $taxability_reason
 * @property-read ?MoneyValue $taxable_money
 * Presence-aware response; omitted optional fields return null. */
final class InvoiceDocumentRow extends Model {
    /** @param array{'amount_money': mixed, 'credit_note_number'?: string, 'is_informational': bool, 'kind': string, 'name'?: string, 'occurred_at'?: string, 'percent'?: float, 'promotion_code'?: string, 'tax_type'?: string, 'taxability_reason'?: string, 'taxable_money'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('InvoiceDocumentRow')); }
    /** The row's signed amount. Informational rows do not contribute to the sum. Signed monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return SignedMoney
     */
    public function getAmountMoney(): SignedMoney { return $this->get('amount_money'); }
    public function hasAmountMoney(): bool { return $this->has('amount_money'); }
    /** Number of the credit note a credit note row names.
     * @return ?string
     */
    public function getCreditNoteNumber(): ?string { return $this->get('credit_note_number'); }
    public function hasCreditNoteNumber(): bool { return $this->has('credit_note_number'); }
    /** Whether the row is shown for information and left out of the sum, such as tax already included in prices, tax not applied, or money refunded to the buyer. A closing `total` or `amount_due` row is informational and states the sum. An opening or sole `total` row contributes to the sum.
     * @return bool
     */
    public function getIsInformational(): bool { return $this->get('is_informational'); }
    public function hasIsInformational(): bool { return $this->has('is_informational'); }
    /** What the row shows. Value enum: "subtotal", "discount", "charge", "tax", "tip", "total", "late_fee", "late_fee_waived", "payments", "credit_note", "credits", "written_off", "amount_due", "refunded".
     * @return string
     */
    public function getKind(): string { return $this->get('kind'); }
    public function hasKind(): bool { return $this->has('kind'); }
    /** Buyer-facing discount, charge, tax jurisdiction, or payment method name. A promotion's discount row carries the promotion's buyer-facing `display_name`.
     * @return ?string
     */
    public function getName(): ?string { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** When the late fee was assessed or waived, or the credit note issued. Format: date-time.
     * @return ?string
     */
    public function getOccurredAt(): ?string { return $this->get('occurred_at'); }
    public function hasOccurredAt(): bool { return $this->has('occurred_at'); }
    /** Rate of a percent-based charge or a tax row, in percent units. multipleOf: 0.0001.
     * @return ?float
     */
    public function getPercent(): ?float { return $this->get('percent'); }
    public function hasPercent(): bool { return $this->has('percent'); }
    /** Promotion code of a discount row.
     * @return ?string
     */
    public function getPromotionCode(): ?string { return $this->get('promotion_code'); }
    public function hasPromotionCode(): bool { return $this->has('promotion_code'); }
    /** The kind of tax on a tax row. Value enum: "sales_tax", "use_tax", "retail_delivery_fee", "vat", "gst", "hst", "pst", "qst", "none".
     * @return ?string
     */
    public function getTaxType(): ?string { return $this->get('tax_type'); }
    public function hasTaxType(): bool { return $this->has('tax_type'); }
    /** Why a tax row's tax is what it is. Value enum: "standard_rated", "not_taxable", "customer_exempt", "tax_disabled", "location_required", "calculation_incomplete", "reverse_charge", "not_collecting", "not_supported", "not_subject_to_tax".
     * @return ?string
     */
    public function getTaxabilityReason(): ?string { return $this->get('taxability_reason'); }
    public function hasTaxabilityReason(): bool { return $this->has('taxability_reason'); }
    /** Taxable amount of a tax row. Tax is rounded line by line, so a row's `amount_money` can differ from `percent` of this amount. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getTaxableMoney(): ?MoneyValue { return $this->get('taxable_money'); }
    public function hasTaxableMoney(): bool { return $this->has('taxable_money'); }
}
