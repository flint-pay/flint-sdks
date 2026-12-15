<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|\DateTimeInterface $event_at
 * @property-read string $name
 * @property-read string $timezone
 * Presence-aware input; omitted fields throw when accessed. */
final class TicketLookupEventInput extends Model {
    /** @param array{'event_at'?: string|\DateTimeInterface, 'name': string, 'timezone'?: string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('TicketLookupEventInput')); }
    /** When the event starts. Omitted when no date is set. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When event_at is omitted; use hasEventAt() or valueOrDefault().
     */
    public function getEventAt(): string|\DateTimeInterface { return $this->get('event_at'); }
    public function hasEventAt(): bool { return $this->has('event_at'); }
    /** The event name.
     * @return string
     * @throws SdkError When name is omitted; use hasName() or valueOrDefault().
     */
    public function getName(): string { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** IANA time zone of the event. Omitted when no time zone is set.
     * @return string
     * @throws SdkError When timezone is omitted; use hasTimezone() or valueOrDefault().
     */
    public function getTimezone(): string { return $this->get('timezone'); }
    public function hasTimezone(): bool { return $this->has('timezone'); }
}
