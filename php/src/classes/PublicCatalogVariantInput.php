<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<PublicResolvedModifierGroupInput|array<array-key, mixed>|\stdClass> $available_modifiers
 * @property-read array{'amount': string, 'currency': string}|object|null $compare_at_price_money
 * @property-read ImageInput|array<array-key, mixed>|\stdClass $image
 * @property-read InventoryAvailabilityInput|array<array-key, mixed>|\stdClass $inventory_availability
 * @property-read bool $is_sold_out
 * @property-read string $name
 * @property-read string $product_id
 * @property-read list<QuantityPriceBreakInput|array<array-key, mixed>|\stdClass> $quantity_price_breaks
 * @property-read list<CatalogSalePriceInput|array<array-key, mixed>|\stdClass> $sale_prices
 * @property-read list<SelectedProductOptionInput|array<array-key, mixed>|\stdClass> $selected_options
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $unit_price_money
 * @property-read string $variant_id
 * Presence-aware input; omitted fields throw when accessed. */
final class PublicCatalogVariantInput extends Model {
    /** @param array{'available_modifiers'?: list<PublicResolvedModifierGroupInput|array<array-key, mixed>|\stdClass>, 'compare_at_price_money': array{'amount': string, 'currency': string}|object|null, 'image'?: ImageInput|array<array-key, mixed>|\stdClass, 'inventory_availability'?: InventoryAvailabilityInput|array<array-key, mixed>|\stdClass, 'is_sold_out': bool, 'name': string, 'product_id': string, 'quantity_price_breaks': list<QuantityPriceBreakInput|array<array-key, mixed>|\stdClass>, 'sale_prices'?: list<CatalogSalePriceInput|array<array-key, mixed>|\stdClass>, 'selected_options': list<SelectedProductOptionInput|array<array-key, mixed>|\stdClass>, 'unit_price_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'variant_id': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PublicCatalogVariantInput')); }
    /** Modifier groups available for this variant's effective modifier set. Omitted when the variant has none. [] (Value): {@see PublicResolvedModifierGroupInput}. A modifier group as resolved for a payment link line item, with its selection limits, display flags, and options or text settings.
     * @return list<PublicResolvedModifierGroupInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When available_modifiers is omitted; use hasAvailableModifiers() or valueOrDefault().
     */
    public function getAvailableModifiers(): array { return $this->get('available_modifiers'); }
    public function hasAvailableModifiers(): bool { return $this->has('available_modifiers'); }
    /** Current catalog reference unit price for sale display. Null when no variant compare-at price is set. Does not affect the amount charged. anyOf[1] (Value): {@see MoneyValueInput}. Monetary amount represented as integer minor units plus an ISO 4217 currency code. anyOf[2] (Value): null.
     * @return array{'amount': string, 'currency': string}|object|null
     * @throws SdkError When compare_at_price_money is omitted; use hasCompareAtPriceMoney() or valueOrDefault().
     */
    public function getCompareAtPriceMoney(): mixed { return $this->get('compare_at_price_money'); }
    public function hasCompareAtPriceMoney(): bool { return $this->has('compare_at_price_money'); }
    /** Effective primary variant image, inherited from the product when the variant has none. Omitted when neither has an image. An image with its URL, size, and alt text.
     * @return ImageInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When image is omitted; use hasImage() or valueOrDefault().
     */
    public function getImage(): mixed { return $this->get('image'); }
    public function hasImage(): bool { return $this->has('image'); }
    /** Current stock in purchase units for this variant. Use `is_sold_out` to check the line's minimum quantity. Routed inventory and license key stock for one order line, computed at read time. Reads hold no stock.
     * @return InventoryAvailabilityInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When inventory_availability is omitted; use hasInventoryAvailability() or valueOrDefault().
     */
    public function getInventoryAvailability(): mixed { return $this->get('inventory_availability'); }
    public function hasInventoryAvailability(): bool { return $this->has('inventory_availability'); }
    /** True when tracked inventory or the license key pool cannot supply the starting quantity. Uses the minimum quantity when the buyer can adjust the quantity. For a tracked variant that needs a delivery quote, the configured inventory routing source must supply that quantity for at least one offered delivery method. For a variant that needs no quote, stock alone decides. Shipping can use remaining backorder capacity. Pickup requires physical stock. Availability is advisory. Reads and checkout resolution do not hold stock.
     * @return bool
     * @throws SdkError When is_sold_out is omitted; use hasIsSoldOut() or valueOrDefault().
     */
    public function getIsSoldOut(): bool { return $this->get('is_sold_out'); }
    public function hasIsSoldOut(): bool { return $this->has('is_sold_out'); }
    /** Order line name for this variant: the product name plus the variant label.
     * @return string
     * @throws SdkError When name is omitted; use hasName() or valueOrDefault().
     */
    public function getName(): string { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** Identifier of the product the offered variant belongs to. Example: "prod_01KEZF7C00BVSHCNWVH528HB66".
     * @return string
     * @throws SdkError When product_id is omitted; use hasProductId() or valueOrDefault().
     */
    public function getProductId(): string { return $this->get('product_id'); }
    public function hasProductId(): bool { return $this->has('product_id'); }
    /** Default quantity breaks for this variant. Use the largest `minimum_quantity` at or below the quantity on the order line. An empty array uses the base price. [] (Value): {@see QuantityPriceBreakInput}. A net unit price that applies when one catalog line reaches minimum_quantity.
     * @return list<QuantityPriceBreakInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When quantity_price_breaks is omitted; use hasQuantityPriceBreaks() or valueOrDefault().
     */
    public function getQuantityPriceBreaks(): array { return $this->get('quantity_price_breaks'); }
    public function hasQuantityPriceBreaks(): bool { return $this->has('quantity_price_breaks'); }
    /** Pre-tax price previews for current automatic promotions that apply to this line on its own, before modifiers and other cart adjustments. Omitted when there is no preview. Checkout evaluates eligibility and totals for the full order. [] (Value): {@see CatalogSalePriceInput}. Pre-tax price previews for current automatic promotions that apply to this line on its own, before modifiers and other cart adjustments. Omitted when there is no preview. Checkout evaluates eligibility and totals for the full order.
     * @return list<CatalogSalePriceInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When sale_prices is omitted; use hasSalePrices() or valueOrDefault().
     */
    public function getSalePrices(): array { return $this->get('sale_prices'); }
    public function hasSalePrices(): bool { return $this->has('sale_prices'); }
    /** The variant's product option values, in product option position order. Empty when the product has no options. [] (Value): {@see SelectedProductOptionInput}. An option and value chosen for a product variant, such as size Large.
     * @return list<SelectedProductOptionInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When selected_options is omitted; use hasSelectedOptions() or valueOrDefault().
     */
    public function getSelectedOptions(): array { return $this->get('selected_options'); }
    public function hasSelectedOptions(): bool { return $this->has('selected_options'); }
    /** Current catalog base unit price. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When unit_price_money is omitted; use hasUnitPriceMoney() or valueOrDefault().
     */
    public function getUnitPriceMoney(): mixed { return $this->get('unit_price_money'); }
    public function hasUnitPriceMoney(): bool { return $this->has('unit_price_money'); }
    /** ID of the offered product variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
     * @return string
     * @throws SdkError When variant_id is omitted; use hasVariantId() or valueOrDefault().
     */
    public function getVariantId(): string { return $this->get('variant_id'); }
    public function hasVariantId(): bool { return $this->has('variant_id'); }
}
