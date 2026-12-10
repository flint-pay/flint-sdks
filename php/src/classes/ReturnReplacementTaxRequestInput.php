<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read OrderDraftLineItemTaxCalculationRequestModelInput|array<array-key, mixed>|\stdClass $calculation
 * @property-read string $line_item_tax_category
 * @property-read bool $taxable
 * Presence-aware input; omitted fields throw when accessed. */
final class ReturnReplacementTaxRequestInput extends Model {
    /** @param array{'calculation'?: OrderDraftLineItemTaxCalculationRequestModelInput|array<array-key, mixed>|\stdClass, 'line_item_tax_category'?: string, 'taxable'?: bool}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ReturnReplacementTaxRequestInput')); }
    /** Percentage tax components and price mode. Required when supplying tax for an external-tax replacement. A tax calculation you supply for a draft order line item, made of tax components and a price mode.
     * @return OrderDraftLineItemTaxCalculationRequestModelInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When calculation is omitted; use hasCalculation() or valueOrDefault().
     */
    public function getCalculation(): mixed { return $this->get('calculation'); }
    public function hasCalculation(): bool { return $this->has('calculation'); }
    /** Tax category for custom replacement merchandise on automatic-tax orders. Omit to use the order's default category. Value enum: "general", "physical_goods", "digital_goods", "software", "saas", "services", "professional_services", "food", "prepared_food", "clothing", "medical_goods", "admission".
     * @return string
     * @throws SdkError When line_item_tax_category is omitted; use hasLineItemTaxCategory() or valueOrDefault().
     */
    public function getLineItemTaxCategory(): string { return $this->get('line_item_tax_category'); }
    public function hasLineItemTaxCategory(): bool { return $this->has('line_item_tax_category'); }
    /** Whether custom replacement merchandise is taxable. Defaults to true with automatic tax or a supplied calculation. Catalog merchandise uses its catalog taxability.
     * @return bool
     * @throws SdkError When taxable is omitted; use hasTaxable() or valueOrDefault().
     */
    public function getTaxable(): bool { return $this->get('taxable'); }
    public function hasTaxable(): bool { return $this->has('taxable'); }
}
