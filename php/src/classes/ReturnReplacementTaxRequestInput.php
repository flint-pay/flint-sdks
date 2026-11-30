<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read OrderDraftLineItemTaxCalculationRequestModelInput|array<array-key, mixed>|\stdClass $calculation
 * @property-read bool $taxable
 * Presence-aware input; omitted fields throw when accessed. */
final class ReturnReplacementTaxRequestInput extends Model {
    /** @param array{'calculation': OrderDraftLineItemTaxCalculationRequestModelInput|array<array-key, mixed>|\stdClass, 'taxable'?: bool}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ReturnReplacementTaxRequestInput')); }
    /** External percentage tax components and price mode for this replacement line. A tax calculation you supply for a draft order line item, made of tax components and a price mode.
     * @return OrderDraftLineItemTaxCalculationRequestModelInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When calculation is omitted; use hasCalculation() or valueOrDefault().
     */
    public function getCalculation(): mixed { return $this->get('calculation'); }
    public function hasCalculation(): bool { return $this->has('calculation'); }
    /** Whether custom replacement merchandise is taxable. Defaults to true for custom merchandise with this calculation. Omit for catalog merchandise, which uses the catalog's taxability.
     * @return bool
     * @throws SdkError When taxable is omitted; use hasTaxable() or valueOrDefault().
     */
    public function getTaxable(): bool { return $this->get('taxable'); }
    public function hasTaxable(): bool { return $this->has('taxable'); }
}
