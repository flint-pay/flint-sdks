<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?string $ends_at
 * @property-read ?string $starts_at
 * @property-read ?string $timezone
 * Presence-aware response; omitted optional fields return null. */
final class LoyaltyEarningSchedule extends Model {
    /** @param array{'ends_at'?: string, 'starts_at'?: string, 'timezone'?: string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyEarningSchedule')); }
    /** Time when the rule stops applying. Omit for no end time. Format: date-time.
     * @return ?string
     */
    public function getEndsAt(): ?string { return $this->get('ends_at'); }
    public function hasEndsAt(): bool { return $this->has('ends_at'); }
    /** Earliest time the rule applies. Omit for no start time. Format: date-time.
     * @return ?string
     */
    public function getStartsAt(): ?string { return $this->get('starts_at'); }
    public function hasStartsAt(): bool { return $this->has('starts_at'); }
    /** IANA timezone used for display. The timestamps are absolute. minLength: 1. maxLength: 255.
     * @return ?string
     */
    public function getTimezone(): ?string { return $this->get('timezone'); }
    public function hasTimezone(): bool { return $this->has('timezone'); }
}
