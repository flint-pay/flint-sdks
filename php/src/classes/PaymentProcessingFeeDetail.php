<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read MoneyValue $amount_money
 * @property-read ?MoneyValue $basis_money
 * @property-read ?float $percent
 * @property-read string $type
 * Presence-aware response; omitted optional fields return null. */
final class PaymentProcessingFeeDetail extends Model {
    /** @param array{'amount_money': mixed, 'basis_money'?: mixed, 'percent'?: float, 'type': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PaymentProcessingFeeDetail')); }
    /** This component's amount, in the payment currency. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getAmountMoney(): MoneyValue { return $this->get('amount_money'); }
    public function hasAmountMoney(): bool { return $this->has('amount_money'); }
    /** The amount percent applied to, in the payment currency. Present exactly when percent is. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getBasisMoney(): ?MoneyValue { return $this->get('basis_money'); }
    public function hasBasisMoney(): bool { return $this->has('basis_money'); }
    /** The rate this component charged, in percent. A value of 3.79 means 3.79%. The rate comes from when Flint priced the payment and can differ from your current rates. Present only when amount_money equals basis_money times the rate divided by 100, rounded half up. Fixed components and tiered rates always omit percent and basis_money. Both fields are also absent when a minimum, cap, or split concession adjusted the component's amount. minimum: 0. maximum: 100. multipleOf: 0.0001.
     * @return ?float
     */
    public function getPercent(): ?float { return $this->get('percent'); }
    public function hasPercent(): bool { return $this->has('percent'); }
    /** Applied fee component: base percentage, international card, manual entry, currency conversion, fixed amount, or Tap to Pay. Value enum: "base", "international_card", "manual_entry", "currency_conversion", "fixed", "tap_to_pay".
     * @return string
     */
    public function getType(): string { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
}
