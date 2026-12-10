<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?string $bundle_id
 * @property-read string $name
 * @property-read int $net_quantity
 * @property-read MoneyValue $net_sales_money
 * @property-read int $orders_count
 * @property-read ?string $product_id
 * @property-read string $product_sales_type
 * @property-read int $quantity
 * @property-read MoneyValue $refunded_money
 * @property-read int $refunded_quantity
 * @property-read MoneyValue $sales_money
 * Presence-aware response; omitted optional fields return null. */
final class ProductSales extends Model {
    /** @param array{'bundle_id'?: string, 'name': string, 'net_quantity': int, 'net_sales_money': mixed, 'orders_count': int, 'product_id'?: string, 'product_sales_type': string, 'quantity': int, 'refunded_money': mixed, 'refunded_quantity': int, 'sales_money': mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ProductSales')); }
    /** The bundle ID, present when product_sales_type is bundle. pattern: ^bun_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return ?string
     */
    public function getBundleId(): ?string { return $this->get('bundle_id'); }
    public function hasBundleId(): bool { return $this->has('bundle_id'); }
    /** The current product or bundle name, or the most recent line name if the catalog entry is gone. Custom sales use the exact line name.
     * @return string
     */
    public function getName(): string { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** Quantity minus refunded_quantity. Whole-number quantity; fractional quantities are not supported. Format: int64. minimum: 0.
     * @return int
     */
    public function getNetQuantity(): int { return $this->get('net_quantity'); }
    public function hasNetQuantity(): bool { return $this->has('net_quantity'); }
    /** Sales_money minus refunded_money in the selected currency. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getNetSalesMoney(): MoneyValue { return $this->get('net_sales_money'); }
    public function hasNetSalesMoney(): bool { return $this->has('net_sales_money'); }
    /** Distinct completed orders that include a line in this group. Format: int64. minimum: 1.
     * @return int
     */
    public function getOrdersCount(): int { return $this->get('orders_count'); }
    public function hasOrdersCount(): bool { return $this->has('orders_count'); }
    /** The product ID, present when product_sales_type is product. pattern: ^prod_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return ?string
     */
    public function getProductId(): ?string { return $this->get('product_id'); }
    public function hasProductId(): bool { return $this->has('product_id'); }
    /** Whether the sales are for one product, one bundle, or custom lines with the same name. Value enum: "product", "bundle", "custom".
     * @return string
     */
    public function getProductSalesType(): string { return $this->get('product_sales_type'); }
    public function hasProductSalesType(): bool { return $this->has('product_sales_type'); }
    /** Total units on the original order lines, including units later refunded. Whole-number quantity; fractional quantities are not supported. Format: int64. minimum: 0.
     * @return int
     */
    public function getQuantity(): int { return $this->get('quantity'); }
    public function hasQuantity(): bool { return $this->has('quantity'); }
    /** Sum of line refunded_money in the selected currency, whenever the refund happened. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getRefundedMoney(): MoneyValue { return $this->get('refunded_money'); }
    public function hasRefundedMoney(): bool { return $this->has('refunded_money'); }
    /** Units refunded from those lines, whenever the refund happened. Whole-number quantity; fractional quantities are not supported. Format: int64. minimum: 0.
     * @return int
     */
    public function getRefundedQuantity(): int { return $this->get('refunded_quantity'); }
    public function hasRefundedQuantity(): bool { return $this->has('refunded_quantity'); }
    /** Sum of line total_money in the selected currency, after discounts and including tax charged on each line. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getSalesMoney(): MoneyValue { return $this->get('sales_money'); }
    public function hasSalesMoney(): bool { return $this->has('sales_money'); }
}
