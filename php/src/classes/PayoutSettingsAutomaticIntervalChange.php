<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $interval
 * @property-read MoneyValue $volume_threshold_money
 * @property-read int $volume_window_days
 * Presence-aware response; omitted optional fields return null. */
final class PayoutSettingsAutomaticIntervalChange extends Model {
    /** @param array{'interval': string, 'volume_threshold_money': mixed, 'volume_window_days': int, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PayoutSettingsAutomaticIntervalChange')); }
    /** Interval Flint switches your payouts to. Currently always daily. Value enum: "manual", "daily", "weekly", "monthly", "other".
     * @return string
     */
    public function getInterval(): string { return $this->get('interval'); }
    public function hasInterval(): bool { return $this->has('interval'); }
    /** Volume of live payments captured in USD that triggers the switch. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getVolumeThresholdMoney(): MoneyValue { return $this->get('volume_threshold_money'); }
    public function hasVolumeThresholdMoney(): bool { return $this->has('volume_threshold_money'); }
    /** Number of days, counting back from now, when live payments captured in USD count toward volume_threshold_money. Format: int32. minimum: 1.
     * @return int
     */
    public function getVolumeWindowDays(): int { return $this->get('volume_window_days'); }
    public function hasVolumeWindowDays(): bool { return $this->has('volume_window_days'); }
}
