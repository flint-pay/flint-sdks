<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read int $completed_cycles
 * @property-read string|\DateTimeInterface $period_end_at
 * @property-read string|\DateTimeInterface $period_ends_at
 * @property-read string|\DateTimeInterface $period_started_at
 * @property-read string $type
 * Presence-aware input; omitted fields throw when accessed. */
final class SubscriptionBillingStartInputImportedInput extends Model {
    /** @param array{'completed_cycles'?: int, 'period_end_at'?: string|\DateTimeInterface, 'period_ends_at'?: string|\DateTimeInterface, 'period_started_at': string|\DateTimeInterface, 'type': string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('SubscriptionBillingStartInputImportedInput')); }
    /** Billing cycles already charged on the previous billing system, including the current imported period. Defaults to 1 and must be at least 1. The subscription starts with this completed_cycles count; its next renewal has subscription_cycle one higher. minimum: 1. Default: 1.
     * @return int
     * @throws SdkError When completed_cycles is omitted; use hasCompletedCycles() or valueOrDefault().
     */
    public function getCompletedCycles(): int { return $this->get('completed_cycles'); }
    public function hasCompletedCycles(): bool { return $this->has('completed_cycles'); }
    /** When the paid period ends on the previous system. Must be in the future. Send this when you know the next charge time. Otherwise, Flint adds one billing interval to period_started_at, using the store time zone for monthly and yearly intervals. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When period_end_at is omitted; use hasPeriodEndAt() or valueOrDefault().
     */
    public function getPeriodEndAt(): string|\DateTimeInterface { return $this->get('period_end_at'); }
    public function hasPeriodEndAt(): bool { return $this->has('period_end_at'); }
    /** When the paid period ends on the previous system. Must be in the future. Send this when you know the next charge time. Otherwise, Flint adds one billing interval to period_started_at, using the store time zone for monthly and yearly intervals. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When period_ends_at is omitted; use hasPeriodEndsAt() or valueOrDefault().
     */
    public function getPeriodEndsAt(): string|\DateTimeInterface { return $this->get('period_ends_at'); }
    public function hasPeriodEndsAt(): bool { return $this->has('period_ends_at'); }
    /** Start of the already-running billing period being imported. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When period_started_at is omitted; use hasPeriodStartedAt() or valueOrDefault().
     */
    public function getPeriodStartedAt(): string|\DateTimeInterface { return $this->get('period_started_at'); }
    public function hasPeriodStartedAt(): bool { return $this->has('period_started_at'); }
    /** Continues a billing period already paid for on another system. Value enum: "imported".
     * @return string
     * @throws SdkError When type is omitted; use hasType() or valueOrDefault().
     */
    public function getType(): string { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
}
