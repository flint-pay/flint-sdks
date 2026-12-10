<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $expected_outstanding_money
 * @property-read int $expected_version
 * @property-read string $po_number
 * Presence-aware input; omitted fields throw when accessed. */
final class PlaceCheckoutSessionOnAccountRequestInput extends Model {
    /** @param array{'expected_outstanding_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'expected_version'?: int, 'po_number'?: string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PlaceCheckoutSessionOnAccountRequestInput')); }
    /** The outstanding amount the buyer approved. If the amount or currency has changed, refresh the order before trying again. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When expected_outstanding_money is omitted; use hasExpectedOutstandingMoney() or valueOrDefault().
     */
    public function getExpectedOutstandingMoney(): mixed { return $this->get('expected_outstanding_money'); }
    public function hasExpectedOutstandingMoney(): bool { return $this->has('expected_outstanding_money'); }
    /** Apply the placement only if the checkout session still has this version. Format: int64. minimum: 1.
     * @return int
     * @throws SdkError When expected_version is omitted; use hasExpectedVersion() or valueOrDefault().
     */
    public function getExpectedVersion(): int { return $this->get('expected_version'); }
    public function hasExpectedVersion(): bool { return $this->has('expected_version'); }
    /** The buyer's purchase order number. Omit it to use the checkout's po_number custom field answer, if present. minLength: 1. maxLength: 255.
     * @return string
     * @throws SdkError When po_number is omitted; use hasPoNumber() or valueOrDefault().
     */
    public function getPoNumber(): string { return $this->get('po_number'); }
    public function hasPoNumber(): bool { return $this->has('po_number'); }
}
