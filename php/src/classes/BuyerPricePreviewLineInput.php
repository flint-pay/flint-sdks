<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read PricePreviewScheduleInput|array<array-key, mixed>|\stdClass $price_schedule
 * @property-read int $quantity
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $unit_price_money
 * @property-read string $variant_id
 * Presence-aware input; omitted fields throw when accessed. */
final class BuyerPricePreviewLineInput extends Model {
    /** @param array{'price_schedule': PricePreviewScheduleInput|array<array-key, mixed>|\stdClass, 'quantity': int, 'unit_price_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'variant_id': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BuyerPricePreviewLineInput')); }
    /** Base price and quantity breaks used to select this unit price. The schedule used to select the line's net unit price.
     * @return PricePreviewScheduleInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When price_schedule is omitted; use hasPriceSchedule() or valueOrDefault().
     */
    public function getPriceSchedule(): mixed { return $this->get('price_schedule'); }
    public function hasPriceSchedule(): bool { return $this->has('price_schedule'); }
    /** The requested whole-number quantity, since fractional quantities are not supported. Format: int64.
     * @return int
     * @throws SdkError When quantity is omitted; use hasQuantity() or valueOrDefault().
     */
    public function getQuantity(): int { return $this->get('quantity'); }
    public function hasQuantity(): bool { return $this->has('quantity'); }
    /** Net unit price for the requested quantity, before modifiers, promotions, tax, and delivery. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When unit_price_money is omitted; use hasUnitPriceMoney() or valueOrDefault().
     */
    public function getUnitPriceMoney(): mixed { return $this->get('unit_price_money'); }
    public function hasUnitPriceMoney(): bool { return $this->has('unit_price_money'); }
    /** The requested variant ID. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
     * @return string
     * @throws SdkError When variant_id is omitted; use hasVariantId() or valueOrDefault().
     */
    public function getVariantId(): string { return $this->get('variant_id'); }
    public function hasVariantId(): bool { return $this->has('variant_id'); }
}
