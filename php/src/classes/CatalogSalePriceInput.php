<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read bool $is_per_unit
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $original_price_money
 * @property-read bool $per_unit
 * @property-read list<string> $promotion_names
 * @property-read int $quantity
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $sale_price_money
 * Presence-aware input; omitted fields throw when accessed. */
final class CatalogSalePriceInput extends Model {
    /** @param array{'is_per_unit'?: bool, 'original_price_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'per_unit'?: bool, 'promotion_names': list<string>, 'quantity': int, 'sale_price_money': MoneyValueInput|array<array-key, mixed>|\stdClass, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CatalogSalePriceInput')); }
    /** When true, multiply the preview by your line quantity if its current catalog unit price still matches original_price_money. When false, use it only for the given quantity and original price.
     * @return bool
     * @throws SdkError When is_per_unit is omitted; use hasIsPerUnit() or valueOrDefault().
     */
    public function getIsPerUnit(): bool { return $this->get('is_per_unit'); }
    public function hasIsPerUnit(): bool { return $this->has('is_per_unit'); }
    /** Catalog price before automatic promotions for the given quantity. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When original_price_money is omitted; use hasOriginalPriceMoney() or valueOrDefault().
     */
    public function getOriginalPriceMoney(): mixed { return $this->get('original_price_money'); }
    public function hasOriginalPriceMoney(): bool { return $this->has('original_price_money'); }
    /** When true, multiply the preview by your line quantity if its current catalog unit price still matches original_price_money. When false, use it only for the given quantity and original price.
     * @return bool
     * @throws SdkError When per_unit is omitted; use hasPerUnit() or valueOrDefault().
     */
    public function getPerUnit(): bool { return $this->get('per_unit'); }
    public function hasPerUnit(): bool { return $this->has('per_unit'); }
    /** Buyer-facing names of the automatic promotions included in the sale price. [] (Value): string.
     * @return list<string>
     * @throws SdkError When promotion_names is omitted; use hasPromotionNames() or valueOrDefault().
     */
    public function getPromotionNames(): array { return $this->get('promotion_names'); }
    public function hasPromotionNames(): bool { return $this->has('promotion_names'); }
    /** The line quantity this preview prices, or one when per_unit is true. Flint prices whole units because fractional quantities are not supported. Format: int64.
     * @return int
     * @throws SdkError When quantity is omitted; use hasQuantity() or valueOrDefault().
     */
    public function getQuantity(): int { return $this->get('quantity'); }
    public function hasQuantity(): bool { return $this->has('quantity'); }
    /** Catalog price after eligible automatic line promotions for the given quantity. Equals the original price when this quantity has no savings. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When sale_price_money is omitted; use hasSalePriceMoney() or valueOrDefault().
     */
    public function getSalePriceMoney(): mixed { return $this->get('sale_price_money'); }
    public function hasSalePriceMoney(): bool { return $this->has('sale_price_money'); }
}
