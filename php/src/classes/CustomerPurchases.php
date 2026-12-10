<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<string> $currencies
 * @property-read string $currency
 * @property-read string|null $last_purchase_at
 * @property-read SignedMoney $net_collected_money
 * @property-read string $observed_at
 * @property-read MoneyValue $paid_money
 * @property-read int $paid_order_count
 * @property-read MoneyValue $refunded_money
 * Presence-aware response; omitted optional fields return null. */
final class CustomerPurchases extends Model {
    /** @param array{'currencies': list<string>, 'currency': string, 'last_purchase_at': string|null, 'net_collected_money': mixed, 'observed_at': string, 'paid_money': mixed, 'paid_order_count': int, 'refunded_money': mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CustomerPurchases')); }
    /** Every currency the customer has paid orders in, sorted. Empty when there are none. Orders in other currencies contribute to this list, paid_order_count, and last_purchase_at. [] (Value): string.
     * @return list<string>
     */
    public function getCurrencies(): array { return $this->get('currencies'); }
    public function hasCurrencies(): bool { return $this->has('currencies'); }
    /** Your account's default currency. The money fields count only paid orders in this currency. Uses ISO 4217 currency codes. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     * @return string
     */
    public function getCurrency(): string { return $this->get('currency'); }
    public function hasCurrency(): bool { return $this->has('currency'); }
    /** When collection completed on the customer's most recent paid order, in any currency. Null when the customer has no paid order. Format: date-time.
     * @return string|null
     */
    public function getLastPurchaseAt(): string|null { return $this->get('last_purchase_at'); }
    public function hasLastPurchaseAt(): bool { return $this->has('last_purchase_at'); }
    /** paid_money minus refunded_money minus money lost to disputes. The sum of the orders' settlement_amounts.net_collected_money. Can be negative. Signed monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return SignedMoney
     */
    public function getNetCollectedMoney(): SignedMoney { return $this->get('net_collected_money'); }
    public function hasNetCollectedMoney(): bool { return $this->has('net_collected_money'); }
    /** UTC time the summary was computed, at second precision. Format: date-time.
     * @return string
     */
    public function getObservedAt(): string { return $this->get('observed_at'); }
    public function hasObservedAt(): bool { return $this->has('observed_at'); }
    /** Collected on paid orders in currency, net of reversed payments, before refunds. The sum of their settlement_amounts.paid_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getPaidMoney(): MoneyValue { return $this->get('paid_money'); }
    public function hasPaidMoney(): bool { return $this->has('paid_money'); }
    /** Count of paid orders in every currency. These are orders for this customer whose collection has completed. Refunded and disputed orders still count. Format: int64. minimum: 0.
     * @return int
     */
    public function getPaidOrderCount(): int { return $this->get('paid_order_count'); }
    public function hasPaidOrderCount(): bool { return $this->has('paid_order_count'); }
    /** Refunded on those orders, whenever the refund happened. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getRefundedMoney(): MoneyValue { return $this->get('refunded_money'); }
    public function hasRefundedMoney(): bool { return $this->has('refunded_money'); }
}
