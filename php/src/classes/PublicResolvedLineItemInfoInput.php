<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<PublicResolvedModifierGroupInput|array<array-key, mixed>|\stdClass> $available_modifiers
 * @property-read list<PublicCatalogVariantInput|array<array-key, mixed>|\stdClass> $available_variants
 * @property-read list<PublicResolvedBundleComponentInput|array<array-key, mixed>|\stdClass> $bundle_components
 * @property-read string $bundle_id
 * @property-read string $catalog_object_type
 * @property-read array{'amount': string, 'currency': string}|object|null $compare_at_price_money
 * @property-read ImageInput|array<array-key, mixed>|\stdClass $image
 * @property-read InventoryAvailabilityInput|array<array-key, mixed>|\stdClass $inventory_availability
 * @property-read bool $is_inventory_tracked
 * @property-read bool $is_sold_out
 * @property-read string $key
 * @property-read string $product_id
 * @property-read list<PublicCatalogOptionInput|array<array-key, mixed>|\stdClass> $product_options
 * @property-read list<QuantityPriceBreakInput|array<array-key, mixed>|\stdClass> $quantity_price_breaks
 * @property-read string $resolved_description
 * @property-read string $resolved_name
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $resolved_unit_price_money
 * @property-read list<CatalogSalePriceInput|array<array-key, mixed>|\stdClass> $sale_prices
 * @property-read list<SelectedProductOptionInput|array<array-key, mixed>|\stdClass> $selected_options
 * @property-read string $variant_id
 * Presence-aware input; omitted fields throw when accessed. */
final class PublicResolvedLineItemInfoInput extends Model {
    /** @param array{'available_modifiers'?: list<PublicResolvedModifierGroupInput|array<array-key, mixed>|\stdClass>, 'available_variants'?: list<PublicCatalogVariantInput|array<array-key, mixed>|\stdClass>, 'bundle_components'?: list<PublicResolvedBundleComponentInput|array<array-key, mixed>|\stdClass>, 'bundle_id'?: string, 'catalog_object_type'?: string, 'compare_at_price_money': array{'amount': string, 'currency': string}|object|null, 'image'?: ImageInput|array<array-key, mixed>|\stdClass, 'inventory_availability'?: InventoryAvailabilityInput|array<array-key, mixed>|\stdClass, 'is_inventory_tracked'?: bool, 'is_sold_out': bool, 'key': string, 'product_id'?: string, 'product_options'?: list<PublicCatalogOptionInput|array<array-key, mixed>|\stdClass>, 'quantity_price_breaks': list<QuantityPriceBreakInput|array<array-key, mixed>|\stdClass>, 'resolved_description'?: string, 'resolved_name'?: string, 'resolved_unit_price_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'sale_prices'?: list<CatalogSalePriceInput|array<array-key, mixed>|\stdClass>, 'selected_options'?: list<SelectedProductOptionInput|array<array-key, mixed>|\stdClass>, 'variant_id'?: string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PublicResolvedLineItemInfoInput')); }
    /** Modifier groups the buyer can choose from for this item. [] (Value): {@see PublicResolvedModifierGroupInput}. A modifier group as resolved for a payment link line item, with its selection limits, display flags, and options or text settings.
     * @return list<PublicResolvedModifierGroupInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When available_modifiers is omitted; use hasAvailableModifiers() or valueOrDefault().
     */
    public function getAvailableModifiers(): array { return $this->get('available_modifiers'); }
    public function hasAvailableModifiers(): bool { return $this->has('available_modifiers'); }
    /** Listed variants that can currently be sold in the line currency, in variant_ids order. Inactive, archived, unsellable, and other-currency variants are omitted. Each variant includes its advisory sold-out state and its own modifiers. Present only on variant_ids lines. [] (Value): {@see PublicCatalogVariantInput}. A variant that can be sold now, with its current price, options, image, modifiers, and advisory stock state.
     * @return list<PublicCatalogVariantInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When available_variants is omitted; use hasAvailableVariants() or valueOrDefault().
     */
    public function getAvailableVariants(): array { return $this->get('available_variants'); }
    public function hasAvailableVariants(): bool { return $this->has('available_variants'); }
    /** The components of the bundle. Present for a bundle line item. [] (Value): {@see PublicResolvedBundleComponentInput}. One component of a bundle on a resolved payment link line item, with its variant and quantity.
     * @return list<PublicResolvedBundleComponentInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When bundle_components is omitted; use hasBundleComponents() or valueOrDefault().
     */
    public function getBundleComponents(): array { return $this->get('bundle_components'); }
    public function hasBundleComponents(): bool { return $this->has('bundle_components'); }
    /** ID of the bundle this line item sells. Example: "bun_01KEZF7C00TQ6S76Z6CVQF5SVN".
     * @return string
     * @throws SdkError When bundle_id is omitted; use hasBundleId() or valueOrDefault().
     */
    public function getBundleId(): string { return $this->get('bundle_id'); }
    public function hasBundleId(): bool { return $this->has('bundle_id'); }
    /** What the line item sells. Value enum: "variant", "bundle".
     * @return string
     * @throws SdkError When catalog_object_type is omitted; use hasCatalogObjectType() or valueOrDefault().
     */
    public function getCatalogObjectType(): string { return $this->get('catalog_object_type'); }
    public function hasCatalogObjectType(): bool { return $this->has('catalog_object_type'); }
    /** Current catalog reference unit price for sale display. Null when no variant compare-at price is set. Does not affect the amount charged. anyOf[1] (Value): {@see MoneyValueInput}. Monetary amount represented as integer minor units plus an ISO 4217 currency code. anyOf[2] (Value): null.
     * @return array{'amount': string, 'currency': string}|object|null
     * @throws SdkError When compare_at_price_money is omitted; use hasCompareAtPriceMoney() or valueOrDefault().
     */
    public function getCompareAtPriceMoney(): mixed { return $this->get('compare_at_price_money'); }
    public function hasCompareAtPriceMoney(): bool { return $this->has('compare_at_price_money'); }
    /** Image of the variant or bundle. An image with its URL, size, and alt text.
     * @return ImageInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When image is omitted; use hasImage() or valueOrDefault().
     */
    public function getImage(): mixed { return $this->get('image'); }
    public function hasImage(): bool { return $this->has('image'); }
    /** Current stock in purchase units for a fixed variant or bundle. Variant choice lines report stock on each offered variant. Use `is_sold_out` to check the line's minimum quantity. Routed inventory and license key stock for one order line, computed at read time. Reads hold no stock.
     * @return InventoryAvailabilityInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When inventory_availability is omitted; use hasInventoryAvailability() or valueOrDefault().
     */
    public function getInventoryAvailability(): mixed { return $this->get('inventory_availability'); }
    public function hasInventoryAvailability(): bool { return $this->has('inventory_availability'); }
    /** Whether Flint tracks stock for the item.
     * @return bool
     * @throws SdkError When is_inventory_tracked is omitted; use hasIsInventoryTracked() or valueOrDefault().
     */
    public function getIsInventoryTracked(): bool { return $this->get('is_inventory_tracked'); }
    public function hasIsInventoryTracked(): bool { return $this->has('is_inventory_tracked'); }
    /** True when the link's inventory routing source cannot supply the fixed variant or bundle components at the line minimum quantity, or when the license key pool cannot supply the required keys. Offered delivery methods affect availability for items that need a delivery quote. If no quote is needed, stock alone decides. Separate bundle components can use different fulfillment methods. Shipping can use remaining backorder capacity for a fixed variant. Pickup requires physical stock. The minimum is `min_quantity` when quantity adjustment is enabled, otherwise `quantity`. For variant choice lines, true only when every `available_variants` entry is sold out. Always false for ad hoc lines. This read reserves no stock.
     * @return bool
     * @throws SdkError When is_sold_out is omitted; use hasIsSoldOut() or valueOrDefault().
     */
    public function getIsSoldOut(): bool { return $this->get('is_sold_out'); }
    public function hasIsSoldOut(): bool { return $this->has('is_sold_out'); }
    /** Key of the payment link line item this entry describes.
     * @return string
     * @throws SdkError When key is omitted; use hasKey() or valueOrDefault().
     */
    public function getKey(): string { return $this->get('key'); }
    public function hasKey(): bool { return $this->has('key'); }
    /** ID of the product the variant belongs to. Example: "prod_01KEZF7C00BVSHCNWVH528HB66".
     * @return string
     * @throws SdkError When product_id is omitted; use hasProductId() or valueOrDefault().
     */
    public function getProductId(): string { return $this->get('product_id'); }
    public function hasProductId(): bool { return $this->has('product_id'); }
    /** Active product options for a variant_ids line, in option position order. Values include only those used by available_variants and retain value position order. Empty when the product has no options; omitted on fixed variant and bundle lines. [] (Value): {@see PublicCatalogOptionInput}. An active product option, with the values its available variants use.
     * @return list<PublicCatalogOptionInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When product_options is omitted; use hasProductOptions() or valueOrDefault().
     */
    public function getProductOptions(): array { return $this->get('product_options'); }
    public function hasProductOptions(): bool { return $this->has('product_options'); }
    /** Default quantity breaks for a fixed variant. Empty for bundles, variant choice lines, and ad hoc lines. Each offered variant on a variant choice line has its own schedule in available_variants. [] (Value): {@see QuantityPriceBreakInput}. A net unit price that applies when one catalog line reaches minimum_quantity.
     * @return list<QuantityPriceBreakInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When quantity_price_breaks is omitted; use hasQuantityPriceBreaks() or valueOrDefault().
     */
    public function getQuantityPriceBreaks(): array { return $this->get('quantity_price_breaks'); }
    public function hasQuantityPriceBreaks(): bool { return $this->has('quantity_price_breaks'); }
    /** Current catalog description of the variant or bundle, as of this read.
     * @return string
     * @throws SdkError When resolved_description is omitted; use hasResolvedDescription() or valueOrDefault().
     */
    public function getResolvedDescription(): string { return $this->get('resolved_description'); }
    public function hasResolvedDescription(): bool { return $this->has('resolved_description'); }
    /** Current catalog name of the variant or bundle, as of this read.
     * @return string
     * @throws SdkError When resolved_name is omitted; use hasResolvedName() or valueOrDefault().
     */
    public function getResolvedName(): string { return $this->get('resolved_name'); }
    public function hasResolvedName(): bool { return $this->has('resolved_name'); }
    /** Current catalog unit price of the variant or bundle, as of this read. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When resolved_unit_price_money is omitted; use hasResolvedUnitPriceMoney() or valueOrDefault().
     */
    public function getResolvedUnitPriceMoney(): mixed { return $this->get('resolved_unit_price_money'); }
    public function hasResolvedUnitPriceMoney(): bool { return $this->has('resolved_unit_price_money'); }
    /** Pre-tax price previews for current automatic promotions that apply to this line on its own, before modifiers and other cart adjustments. Omitted when there is no preview. Checkout evaluates eligibility and totals for the full order. [] (Value): {@see CatalogSalePriceInput}. Pre-tax price previews for current automatic promotions that apply to this line on its own, before modifiers and other cart adjustments. Omitted when there is no preview. Checkout evaluates eligibility and totals for the full order.
     * @return list<CatalogSalePriceInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When sale_prices is omitted; use hasSalePrices() or valueOrDefault().
     */
    public function getSalePrices(): array { return $this->get('sale_prices'); }
    public function hasSalePrices(): bool { return $this->has('sale_prices'); }
    /** The product options the variant selects, such as size or color. [] (Value): {@see SelectedProductOptionInput}. An option and value chosen for a product variant, such as size Large.
     * @return list<SelectedProductOptionInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When selected_options is omitted; use hasSelectedOptions() or valueOrDefault().
     */
    public function getSelectedOptions(): array { return $this->get('selected_options'); }
    public function hasSelectedOptions(): bool { return $this->has('selected_options'); }
    /** ID of the variant this line item sells. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
     * @return string
     * @throws SdkError When variant_id is omitted; use hasVariantId() or valueOrDefault().
     */
    public function getVariantId(): string { return $this->get('variant_id'); }
    public function hasVariantId(): bool { return $this->has('variant_id'); }
}
