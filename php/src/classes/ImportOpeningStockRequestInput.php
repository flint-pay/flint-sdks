<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $location_id
 * @property-read int $on_hand_quantity
 * Presence-aware input; omitted fields throw when accessed. */
final class ImportOpeningStockRequestInput extends Model {
    /** @param array{'location_id': string, 'on_hand_quantity': int}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ImportOpeningStockRequestInput')); }
    /** The Location where the opening quantity is counted. minLength: 1. pattern: ^loc_[0-9A-HJKMNP-TV-Z]{26}$. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     * @return string
     * @throws SdkError When location_id is omitted; use hasLocationId() or valueOrDefault().
     */
    public function getLocationId(): string { return $this->get('location_id'); }
    public function hasLocationId(): bool { return $this->has('location_id'); }
    /** The quantity on hand at the Location. Send a whole number because fractional quantities are not supported. Format: int64. minimum: 0. maximum: 1000000000.
     * @return int
     * @throws SdkError When on_hand_quantity is omitted; use hasOnHandQuantity() or valueOrDefault().
     */
    public function getOnHandQuantity(): int { return $this->get('on_hand_quantity'); }
    public function hasOnHandQuantity(): bool { return $this->has('on_hand_quantity'); }
}
