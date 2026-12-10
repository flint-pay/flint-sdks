<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $amount_money
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $basis_money
 * @property-read int|float $percent
 * @property-read string $type
 * Presence-aware input; omitted fields throw when accessed. */
final class PaymentProcessingFeeDetailInput extends Model {
    /** @param array{'amount_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'basis_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'percent'?: int|float, 'type': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PaymentProcessingFeeDetailInput')); }
    /** This component's amount, in the payment currency. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When amount_money is omitted; use hasAmountMoney() or valueOrDefault().
     */
    public function getAmountMoney(): mixed { return $this->get('amount_money'); }
    public function hasAmountMoney(): bool { return $this->has('amount_money'); }
    /** The amount percent applied to, in the payment currency. Present exactly when percent is. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When basis_money is omitted; use hasBasisMoney() or valueOrDefault().
     */
    public function getBasisMoney(): mixed { return $this->get('basis_money'); }
    public function hasBasisMoney(): bool { return $this->has('basis_money'); }
    /** The rate this component charged, in percent. A value of 3.79 means 3.79%. The rate comes from when Flint priced the payment and can differ from your current rates. Present only when amount_money equals basis_money times the rate divided by 100, rounded half up. Fixed components and tiered rates always omit percent and basis_money. Both fields are also absent when a minimum, cap, or split concession adjusted the component's amount. minimum: 0. maximum: 100. multipleOf: 0.0001.
     * @return int|float
     * @throws SdkError When percent is omitted; use hasPercent() or valueOrDefault().
     */
    public function getPercent(): int|float { return $this->get('percent'); }
    public function hasPercent(): bool { return $this->has('percent'); }
    /** Applied fee component: base percentage, international card, manual entry, currency conversion, fixed amount, or Tap to Pay. Value enum: "base", "international_card", "manual_entry", "currency_conversion", "fixed", "tap_to_pay".
     * @return string
     * @throws SdkError When type is omitted; use hasType() or valueOrDefault().
     */
    public function getType(): string { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
}
