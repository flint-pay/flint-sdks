<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<string> $currencies
 * @property-read string $currency
 * @property-read string|\DateTimeInterface|null $last_purchase_at
 * @property-read SignedMoneyInput|array<array-key, mixed>|\stdClass $net_collected_money
 * @property-read string|\DateTimeInterface $observed_at
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $paid_money
 * @property-read int $paid_order_count
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $refunded_money
 * Presence-aware input; omitted fields throw when accessed. */
final class CustomerPurchasesInput extends Model {
    /** @param array{'currencies': list<string>, 'currency': string, 'last_purchase_at': string|\DateTimeInterface|null, 'net_collected_money': SignedMoneyInput|array<array-key, mixed>|\stdClass, 'observed_at': string|\DateTimeInterface, 'paid_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'paid_order_count': int, 'refunded_money': MoneyValueInput|array<array-key, mixed>|\stdClass, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CustomerPurchasesInput')); }
    /** Every currency the customer has paid orders in, sorted. Empty when there are none. Orders in other currencies contribute to this list, paid_order_count, and last_purchase_at. [] (Value): string.
     * @return list<string>
     * @throws SdkError When currencies is omitted; use hasCurrencies() or valueOrDefault().
     */
    public function getCurrencies(): array { return $this->get('currencies'); }
    public function hasCurrencies(): bool { return $this->has('currencies'); }
    /** Your account's default currency. The money fields count only paid orders in this currency. Uses ISO 4217 currency codes. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     * @return string
     * @throws SdkError When currency is omitted; use hasCurrency() or valueOrDefault().
     */
    public function getCurrency(): string { return $this->get('currency'); }
    public function hasCurrency(): bool { return $this->has('currency'); }
    /** When collection completed on the customer's most recent paid order, in any currency. Null when the customer has no paid order. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface|null
     * @throws SdkError When last_purchase_at is omitted; use hasLastPurchaseAt() or valueOrDefault().
     */
    public function getLastPurchaseAt(): string|\DateTimeInterface|null { return $this->get('last_purchase_at'); }
    public function hasLastPurchaseAt(): bool { return $this->has('last_purchase_at'); }
    /** paid_money minus refunded_money minus money lost to disputes. The sum of the orders' settlement_amounts.net_collected_money. Can be negative. Signed monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return SignedMoneyInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When net_collected_money is omitted; use hasNetCollectedMoney() or valueOrDefault().
     */
    public function getNetCollectedMoney(): mixed { return $this->get('net_collected_money'); }
    public function hasNetCollectedMoney(): bool { return $this->has('net_collected_money'); }
    /** UTC time the summary was computed, at second precision. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When observed_at is omitted; use hasObservedAt() or valueOrDefault().
     */
    public function getObservedAt(): string|\DateTimeInterface { return $this->get('observed_at'); }
    public function hasObservedAt(): bool { return $this->has('observed_at'); }
    /** Collected on paid orders in currency, net of reversed payments, before refunds. The sum of their settlement_amounts.paid_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When paid_money is omitted; use hasPaidMoney() or valueOrDefault().
     */
    public function getPaidMoney(): mixed { return $this->get('paid_money'); }
    public function hasPaidMoney(): bool { return $this->has('paid_money'); }
    /** Count of paid orders in every currency. These are orders for this customer whose collection has completed. Refunded and disputed orders still count. Format: int64. minimum: 0.
     * @return int
     * @throws SdkError When paid_order_count is omitted; use hasPaidOrderCount() or valueOrDefault().
     */
    public function getPaidOrderCount(): int { return $this->get('paid_order_count'); }
    public function hasPaidOrderCount(): bool { return $this->has('paid_order_count'); }
    /** Refunded on those orders, whenever the refund happened. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When refunded_money is omitted; use hasRefundedMoney() or valueOrDefault().
     */
    public function getRefundedMoney(): mixed { return $this->get('refunded_money'); }
    public function hasRefundedMoney(): bool { return $this->has('refunded_money'); }
}
