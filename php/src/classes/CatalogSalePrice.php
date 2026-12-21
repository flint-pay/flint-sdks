<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?bool $is_per_unit
 * @property-read MoneyValue $original_price_money
 * @property-read ?bool $per_unit
 * @property-read list<string> $promotion_names
 * @property-read int $quantity
 * @property-read MoneyValue $sale_price_money
 * Presence-aware response; omitted optional fields return null. */
final class CatalogSalePrice extends Model {
    /** @param array{'is_per_unit'?: bool, 'original_price_money': mixed, 'per_unit'?: bool, 'promotion_names': list<string>, 'quantity': int, 'sale_price_money': mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CatalogSalePrice')); }
    /** When true, multiply the preview by your line quantity if its current catalog unit price still matches original_price_money. When false, use it only for the given quantity and original price.
     * @return ?bool
     */
    public function getIsPerUnit(): ?bool { return $this->get('is_per_unit'); }
    public function hasIsPerUnit(): bool { return $this->has('is_per_unit'); }
    /** Catalog price before automatic promotions for the given quantity. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getOriginalPriceMoney(): MoneyValue { return $this->get('original_price_money'); }
    public function hasOriginalPriceMoney(): bool { return $this->has('original_price_money'); }
    /** When true, multiply the preview by your line quantity if its current catalog unit price still matches original_price_money. When false, use it only for the given quantity and original price.
     * @return ?bool
     */
    public function getPerUnit(): ?bool { return $this->get('per_unit'); }
    public function hasPerUnit(): bool { return $this->has('per_unit'); }
    /** Buyer-facing names of the automatic promotions included in the sale price. [] (Value): string.
     * @return list<string>
     */
    public function getPromotionNames(): array { return $this->get('promotion_names'); }
    public function hasPromotionNames(): bool { return $this->has('promotion_names'); }
    /** The line quantity this preview prices, or one when per_unit is true. Flint prices whole units because fractional quantities are not supported. Format: int64.
     * @return int
     */
    public function getQuantity(): int { return $this->get('quantity'); }
    public function hasQuantity(): bool { return $this->has('quantity'); }
    /** Catalog price after eligible automatic line promotions for the given quantity. Equals the original price when this quantity has no savings. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getSalePriceMoney(): MoneyValue { return $this->get('sale_price_money'); }
    public function hasSalePriceMoney(): bool { return $this->has('sale_price_money'); }
}
