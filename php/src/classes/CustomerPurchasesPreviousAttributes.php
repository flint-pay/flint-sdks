<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<string>|null $currencies
 * @property-read string|null $currency
 * @property-read string|null $last_purchase_at
 * @property-read SignedMoneyPreviousAttributes|null $net_collected_money
 * @property-read string|null $observed_at
 * @property-read MoneyValuePreviousAttributes|null $paid_money
 * @property-read int|null $paid_order_count
 * @property-read MoneyValuePreviousAttributes|null $refunded_money
 * Presence-aware response; omitted optional fields return null. */
final class CustomerPurchasesPreviousAttributes extends Model {
    /** @param array{'currencies'?: mixed, 'currency'?: mixed, 'last_purchase_at'?: mixed, 'net_collected_money'?: mixed, 'observed_at'?: mixed, 'paid_money'?: mixed, 'paid_order_count'?: mixed, 'refunded_money'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CustomerPurchasesPreviousAttributes')); }
    /** Every currency the customer has paid orders in, sorted. Empty when there are none. Orders in other currencies contribute to this list, paid_order_count, and last_purchase_at. anyOf[1] (Value): Array of string. Every currency the customer has paid orders in, sorted. Empty when there are none. Orders in other currencies contribute to this list, paid_order_count, and last_purchase_at. anyOf[1][] (Value): string. anyOf[2] (Value): null.
     * @return list<string>|null
     */
    public function getCurrencies(): array|null { return $this->get('currencies'); }
    public function hasCurrencies(): bool { return $this->has('currencies'); }
    /** Your account's default currency. The money fields count only paid orders in this currency. Uses ISO 4217 currency codes. anyOf[1] (Value): string. Your account's default currency. The money fields count only paid orders in this currency. Uses ISO 4217 currency codes. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCurrency(): string|null { return $this->get('currency'); }
    public function hasCurrency(): bool { return $this->has('currency'); }
    /** When collection completed on the customer's most recent paid order, in any currency. Null when the customer has no paid order. anyOf[1] (Value): string. When collection completed on the customer's most recent paid order, in any currency. Null when the customer has no paid order. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getLastPurchaseAt(): string|null { return $this->get('last_purchase_at'); }
    public function hasLastPurchaseAt(): bool { return $this->has('last_purchase_at'); }
    /** paid_money minus refunded_money minus money lost to disputes. The sum of the orders' settlement_amounts.net_collected_money. Can be negative. anyOf[1] (Value): {@see SignedMoneyPreviousAttributes}. anyOf[2] (Value): null.
     * @return SignedMoneyPreviousAttributes|null
     */
    public function getNetCollectedMoney(): SignedMoneyPreviousAttributes|null { return $this->get('net_collected_money'); }
    public function hasNetCollectedMoney(): bool { return $this->has('net_collected_money'); }
    /** UTC time the summary was computed, at second precision. anyOf[1] (Value): string. UTC time the summary was computed, at second precision. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getObservedAt(): string|null { return $this->get('observed_at'); }
    public function hasObservedAt(): bool { return $this->has('observed_at'); }
    /** Collected on paid orders in currency, net of reversed payments, before refunds. The sum of their settlement_amounts.paid_money. anyOf[1] (Value): {@see MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     * @return MoneyValuePreviousAttributes|null
     */
    public function getPaidMoney(): MoneyValuePreviousAttributes|null { return $this->get('paid_money'); }
    public function hasPaidMoney(): bool { return $this->has('paid_money'); }
    /** Count of paid orders in every currency. These are orders for this customer whose collection has completed. Refunded and disputed orders still count. anyOf[1] (Value): integer. Count of paid orders in every currency. These are orders for this customer whose collection has completed. Refunded and disputed orders still count. Format: int64. minimum: 0. anyOf[2] (Value): null.
     * @return int|null
     */
    public function getPaidOrderCount(): int|null { return $this->get('paid_order_count'); }
    public function hasPaidOrderCount(): bool { return $this->has('paid_order_count'); }
    /** Refunded on those orders, whenever the refund happened. anyOf[1] (Value): {@see MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     * @return MoneyValuePreviousAttributes|null
     */
    public function getRefundedMoney(): MoneyValuePreviousAttributes|null { return $this->get('refunded_money'); }
    public function hasRefundedMoney(): bool { return $this->has('refunded_money'); }
}
