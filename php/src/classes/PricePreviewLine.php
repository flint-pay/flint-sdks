<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read CatalogPricing $catalog_pricing
 * @property-read PricePreviewSchedule $price_schedule
 * @property-read int $quantity
 * @property-read MoneyValue $unit_price_money
 * @property-read string $variant_id
 * Presence-aware response; omitted optional fields return null. */
final class PricePreviewLine extends Model {
    /** @param array{'catalog_pricing': mixed, 'price_schedule': mixed, 'quantity': int, 'unit_price_money': mixed, 'variant_id': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PricePreviewLine')); }
    /** The source of the selected schedule and the applied quantity break. The source of a catalog variant line's selected net unit price.
     * @return CatalogPricing
     */
    public function getCatalogPricing(): CatalogPricing { return $this->get('catalog_pricing'); }
    public function hasCatalogPricing(): bool { return $this->has('catalog_pricing'); }
    /** Base price and quantity breaks used to select this unit price. The schedule used to select the line's net unit price.
     * @return PricePreviewSchedule
     */
    public function getPriceSchedule(): PricePreviewSchedule { return $this->get('price_schedule'); }
    public function hasPriceSchedule(): bool { return $this->has('price_schedule'); }
    /** The requested whole-number quantity, since fractional quantities are not supported. Format: int64.
     * @return int
     */
    public function getQuantity(): int { return $this->get('quantity'); }
    public function hasQuantity(): bool { return $this->has('quantity'); }
    /** Net unit price for the requested quantity, before modifiers, promotions, tax, and delivery. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getUnitPriceMoney(): MoneyValue { return $this->get('unit_price_money'); }
    public function hasUnitPriceMoney(): bool { return $this->has('unit_price_money'); }
    /** The requested variant ID.
     * @return string
     */
    public function getVariantId(): string { return $this->get('variant_id'); }
    public function hasVariantId(): bool { return $this->has('variant_id'); }
}
