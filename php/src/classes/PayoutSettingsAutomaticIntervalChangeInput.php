<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $interval
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $volume_threshold_money
 * @property-read int $volume_window_days
 * Presence-aware input; omitted fields throw when accessed. */
final class PayoutSettingsAutomaticIntervalChangeInput extends Model {
    /** @param array{'interval': string, 'volume_threshold_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'volume_window_days': int, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PayoutSettingsAutomaticIntervalChangeInput')); }
    /** Interval Flint switches your payouts to. Currently always daily. Value enum: "manual", "daily", "weekly", "monthly", "other".
     * @return string
     * @throws SdkError When interval is omitted; use hasInterval() or valueOrDefault().
     */
    public function getInterval(): string { return $this->get('interval'); }
    public function hasInterval(): bool { return $this->has('interval'); }
    /** Volume of live payments captured in USD that triggers the switch. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When volume_threshold_money is omitted; use hasVolumeThresholdMoney() or valueOrDefault().
     */
    public function getVolumeThresholdMoney(): mixed { return $this->get('volume_threshold_money'); }
    public function hasVolumeThresholdMoney(): bool { return $this->has('volume_threshold_money'); }
    /** Number of days, counting back from now, when live payments captured in USD count toward volume_threshold_money. Format: int32. minimum: 1.
     * @return int
     * @throws SdkError When volume_window_days is omitted; use hasVolumeWindowDays() or valueOrDefault().
     */
    public function getVolumeWindowDays(): int { return $this->get('volume_window_days'); }
    public function hasVolumeWindowDays(): bool { return $this->has('volume_window_days'); }
}
