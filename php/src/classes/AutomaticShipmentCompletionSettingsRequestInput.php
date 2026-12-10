<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read bool $enabled
 * @property-read int $grace_period_days
 * Presence-aware input; omitted fields throw when accessed. */
final class AutomaticShipmentCompletionSettingsRequestInput extends Model {
    /** @param array{'enabled'?: bool, 'grace_period_days'?: int}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('AutomaticShipmentCompletionSettingsRequestInput')); }
    /** Whether Flint completes dispatched shipment fulfillments automatically. Flint skips shipments with a carrier exception, delivery attempt, or return to sender. Default: true.
     * @return bool
     * @throws SdkError When enabled is omitted; use hasEnabled() or valueOrDefault().
     */
    public function getEnabled(): bool { return $this->get('enabled'); }
    public function hasEnabled(): bool { return $this->has('enabled'); }
    /** Number of 24-hour days to wait after the delivery estimate. Set to 0 to make the shipment due at the estimate. Changes apply to shipments already dispatched. Format: int32. minimum: 0. maximum: 90. Default: 7.
     * @return int
     * @throws SdkError When grace_period_days is omitted; use hasGracePeriodDays() or valueOrDefault().
     */
    public function getGracePeriodDays(): int { return $this->get('grace_period_days'); }
    public function hasGracePeriodDays(): bool { return $this->has('grace_period_days'); }
}
