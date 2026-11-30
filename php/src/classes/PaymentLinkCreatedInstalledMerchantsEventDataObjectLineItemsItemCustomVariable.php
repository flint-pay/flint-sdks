<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?bool $allow_quantity_adjustment
 * @property-read bool $allow_unit_price_adjustment
 * @property-read ?string $bundle_id
 * @property-read ?string $default_variant_id
 * @property-read ?string $description
 * @property-read ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableInventoryAvailability $inventory_availability
 * @property-read bool $is_catalog_item_unavailable
 * @property-read ?bool $is_sold_out
 * @property-read ?string $key
 * @property-read ?int $max_quantity
 * @property-read ?int $max_total_quantity
 * @property-read ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableMaxUnitPriceMoney $max_unit_price_money
 * @property-read ?int $min_quantity
 * @property-read ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableMinUnitPriceMoney $min_unit_price_money
 * @property-read string $name
 * @property-read string $payment_link_line_item_id
 * @property-read ?string $product_id
 * @property-read string|null $product_type
 * @property-read int $quantity
 * @property-read ?int $remaining_quantity
 * @property-read ?string $resolved_name
 * @property-read ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableResolvedPriceRange $resolved_price_range
 * @property-read ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableResolvedUnitPriceMoney $resolved_unit_price_money
 * @property-read ?list<PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableSuggestedUnitPriceMoneyOptionsItem> $suggested_unit_price_money_options
 * @property-read ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableTax $tax
 * @property-read string $type
 * @property-read ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableUnitPriceMoney $unit_price_money
 * @property-read ?string $variant_id
 * @property-read ?list<string> $variant_ids
 * Presence-aware response; omitted optional fields return null. */
final class PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariable extends Model {
    /** @param array{'allow_quantity_adjustment'?: bool, 'allow_unit_price_adjustment': bool, 'bundle_id'?: string, 'default_variant_id'?: string, 'description'?: string, 'inventory_availability'?: mixed, 'is_catalog_item_unavailable': bool, 'is_sold_out'?: bool, 'key'?: string, 'max_quantity'?: int, 'max_total_quantity'?: int, 'max_unit_price_money'?: mixed, 'min_quantity'?: int, 'min_unit_price_money'?: mixed, 'name': string, 'payment_link_line_item_id': string, 'product_id'?: string, 'product_type': string|null, 'quantity': int, 'remaining_quantity'?: int, 'resolved_name'?: string, 'resolved_price_range'?: mixed, 'resolved_unit_price_money'?: mixed, 'suggested_unit_price_money_options'?: list<mixed>, 'tax'?: mixed, 'type': string, 'unit_price_money'?: mixed, 'variant_id'?: string, 'variant_ids'?: list<string>, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariable')); }
    /** Whether the buyer can change the quantity in checkout.
     * @return ?bool
     */
    public function getAllowQuantityAdjustment(): ?bool { return $this->get('allow_quantity_adjustment'); }
    public function hasAllowQuantityAdjustment(): bool { return $this->has('allow_quantity_adjustment'); }
    /** Whether the buyer sets the unit price. Only `custom_variable` lines allow it. Value enum: true.
     * @return bool
     */
    public function getAllowUnitPriceAdjustment(): bool { return $this->get('allow_unit_price_adjustment'); }
    public function hasAllowUnitPriceAdjustment(): bool { return $this->has('allow_unit_price_adjustment'); }
    /** ID of the catalog bundle a `bundle` line sells.
     * @return ?string
     */
    public function getBundleId(): ?string { return $this->get('bundle_id'); }
    public function hasBundleId(): bool { return $this->has('bundle_id'); }
    /** Variant selected when the page opens and used at resolve when the buyer omits a selection. Must be in variant_ids. Omit it to require a buyer selection. pattern: ^var_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return ?string
     */
    public function getDefaultVariantId(): ?string { return $this->get('default_variant_id'); }
    public function hasDefaultVariantId(): bool { return $this->has('default_variant_id'); }
    /** Description of an ad hoc line item.
     * @return ?string
     */
    public function getDescription(): ?string { return $this->get('description'); }
    public function hasDescription(): bool { return $this->has('description'); }
    /** Current stock in purchase units for a fixed variant or bundle on merchant reads. Omitted for event tiers, ad hoc and variant choice lines, and when stock could not be read. Routed inventory and license key stock for one order line, computed at read time. Reads hold no stock.
     * @return ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableInventoryAvailability
     */
    public function getInventoryAvailability(): ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableInventoryAvailability { return $this->get('inventory_availability'); }
    public function hasInventoryAvailability(): bool { return $this->has('inventory_availability'); }
    /** True when the referenced variant or bundle cannot be sold, or no listed variant in variant_ids can be sold in the line currency. Always false on ad hoc line items.
     * @return bool
     */
    public function getIsCatalogItemUnavailable(): bool { return $this->get('is_catalog_item_unavailable'); }
    public function hasIsCatalogItemUnavailable(): bool { return $this->has('is_catalog_item_unavailable'); }
    /** True when event capacity or catalog stock cannot supply the line minimum. For a choice line, true when every offered variant is sold out.
     * @return ?bool
     */
    public function getIsSoldOut(): ?bool { return $this->get('is_sold_out'); }
    public function hasIsSoldOut(): bool { return $this->has('is_sold_out'); }
    /** Keys the resolve override maps. Stable line item key used in checkout overrides. Must not have leading or trailing whitespace. Assigned as line_item_1, line_item_2, and so on when omitted, skipping numbers already used by explicit keys; retained for an existing line item when omitted on update.
     * @return ?string
     */
    public function getKey(): ?string { return $this->get('key'); }
    public function hasKey(): bool { return $this->has('key'); }
    /** Whole-number quantity; fractional quantities are not supported. Format: int32.
     * @return ?int
     */
    public function getMaxQuantity(): ?int { return $this->get('max_quantity'); }
    public function hasMaxQuantity(): bool { return $this->has('max_quantity'); }
    /** Optional whole-number admission capacity across all orders for an event tier; fractional quantities are not supported. Must be at least 1 and cannot exceed event_config.max_total_quantity when the event is capped. Omit for no tier cap; omitting it in a line_items replacement removes an existing cap. Format: int32. minimum: 1.
     * @return ?int
     */
    public function getMaxTotalQuantity(): ?int { return $this->get('max_total_quantity'); }
    public function hasMaxTotalQuantity(): bool { return $this->has('max_total_quantity'); }
    /** Highest unit price the buyer can enter when `allow_unit_price_adjustment` is true. Must be greater than zero and greater than or equal to min_unit_price_money. Omit for no maximum. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableMaxUnitPriceMoney
     */
    public function getMaxUnitPriceMoney(): ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableMaxUnitPriceMoney { return $this->get('max_unit_price_money'); }
    public function hasMaxUnitPriceMoney(): bool { return $this->has('max_unit_price_money'); }
    /** Whole-number quantity; fractional quantities are not supported. Format: int32.
     * @return ?int
     */
    public function getMinQuantity(): ?int { return $this->get('min_quantity'); }
    public function hasMinQuantity(): bool { return $this->has('min_quantity'); }
    /** Lowest unit price the buyer can enter when `allow_unit_price_adjustment` is true. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableMinUnitPriceMoney
     */
    public function getMinUnitPriceMoney(): ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableMinUnitPriceMoney { return $this->get('min_unit_price_money'); }
    public function hasMinUnitPriceMoney(): bool { return $this->has('min_unit_price_money'); }
    /** Name of an ad hoc line item. Catalog lines take the catalog name.
     * @return string
     */
    public function getName(): string { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** Unique identifier for this payment link line item, prefixed `plli_`.
     * @return string
     */
    public function getPaymentLinkLineItemId(): string { return $this->get('payment_link_line_item_id'); }
    public function hasPaymentLinkLineItemId(): bool { return $this->has('payment_link_line_item_id'); }
    /** Parent catalog context only. The product that the variants in variant_ids belong to. Present only on buyer choice lines; refused on input.
     * @return ?string
     */
    public function getProductId(): ?string { return $this->get('product_id'); }
    public function hasProductId(): bool { return $this->has('product_id'); }
    /** Value enum: "physical", "service", "fee", "digital", "gift_card", null. anyOf[1] (Value): (string or null). Classification configured on a custom line for ACH debit. Null when unclassified or catalog-backed; catalog lines get their product classification when checkout starts. Value enum: "physical", "service", "fee", "digital", "gift_card", null. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getProductType(): string|null { return $this->get('product_type'); }
    public function hasProductType(): bool { return $this->has('product_type'); }
    /** Whole-number quantity; fractional quantities are not supported. Format: int32.
     * @return int
     */
    public function getQuantity(): int { return $this->get('quantity'); }
    public function hasQuantity(): bool { return $this->has('quantity'); }
    /** For an event tier, the whole number of admissions left after sales and payment holds, limited by both the tier and event caps. Omitted when neither cap applies. The count uses whole admissions because fractional quantities are not supported. Format: int32.
     * @return ?int
     */
    public function getRemainingQuantity(): ?int { return $this->get('remaining_quantity'); }
    public function hasRemainingQuantity(): bool { return $this->has('remaining_quantity'); }
    /** Current catalog name of the referenced variant or bundle, or the product name for variant_ids lines. A variant reads as the product name, plus the variant name when the variant is a named option combination. This is the catalog value at read time, not a stored snapshot: checkout resolves it again when a buyer opens the link. Absent on ad-hoc line items and when the catalog object no longer exists.
     * @return ?string
     */
    public function getResolvedName(): ?string { return $this->get('resolved_name'); }
    public function hasResolvedName(): bool { return $this->has('resolved_name'); }
    /** Current lowest and highest catalog unit prices among listed variants that can be sold in the line currency. Computed at read time, not stored. Omitted when no listed variant can be sold. The lowest and highest unit prices across a product's variants.
     * @return ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableResolvedPriceRange
     */
    public function getResolvedPriceRange(): ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableResolvedPriceRange { return $this->get('resolved_price_range'); }
    public function hasResolvedPriceRange(): bool { return $this->has('resolved_price_range'); }
    /** Current catalog unit price of the referenced variant or bundle. For a fixed variant this is the base price that applies below the first quantity price break. This is the catalog value at read time, not a stored snapshot: checkout resolves the price again when a buyer opens the link, so the amount a buyer pays can differ. Absent on ad-hoc line items, variant_ids lines, and when the catalog object no longer exists. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableResolvedUnitPriceMoney
     */
    public function getResolvedUnitPriceMoney(): ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableResolvedUnitPriceMoney { return $this->get('resolved_unit_price_money'); }
    public function hasResolvedUnitPriceMoney(): bool { return $this->has('resolved_unit_price_money'); }
    /** Unit prices offered as one-tap choices when the buyer sets the price. Use the same currency for the price, bounds, and suggested prices. [] (Value): {@see PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableSuggestedUnitPriceMoneyOptionsItem}. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?list<PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableSuggestedUnitPriceMoneyOptionsItem>
     */
    public function getSuggestedUnitPriceMoneyOptions(): ?array { return $this->get('suggested_unit_price_money_options'); }
    public function hasSuggestedUnitPriceMoneyOptions(): bool { return $this->has('suggested_unit_price_money_options'); }
    /** Tax settings for an ad hoc line item. Catalog lines use the catalog's. A line item's tax category and whether it is taxable.
     * @return ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableTax
     */
    public function getTax(): ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableTax { return $this->get('tax'); }
    public function hasTax(): bool { return $this->has('tax'); }
    /** How the line item is defined. Value enum: "custom_variable".
     * @return string
     */
    public function getType(): string { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
    /** Price of one unit of a `custom_fixed` line item. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableUnitPriceMoney
     */
    public function getUnitPriceMoney(): ?PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableUnitPriceMoney { return $this->get('unit_price_money'); }
    public function hasUnitPriceMoney(): bool { return $this->has('unit_price_money'); }
    /** ID of the catalog variant a `variant` line sells.
     * @return ?string
     */
    public function getVariantId(): ?string { return $this->get('variant_id'); }
    public function hasVariantId(): bool { return $this->has('variant_id'); }
    /** Variant IDs buyers may choose from, in the order offered. Contains 1 to 100 unique, active, sellable variants of one product in one currency. Available only on standard payment links. Mutually exclusive with variant_id, bundle_id, and ad hoc line item fields. minItems: 1. maxItems: 100. uniqueItems: true. [] (Value): string. pattern: ^var_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return ?list<string>
     */
    public function getVariantIds(): ?array { return $this->get('variant_ids'); }
    public function hasVariantIds(): bool { return $this->has('variant_ids'); }
}
