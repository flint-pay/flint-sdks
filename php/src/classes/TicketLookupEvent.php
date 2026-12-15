<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?string $event_at
 * @property-read string $name
 * @property-read ?string $timezone
 * Presence-aware response; omitted optional fields return null. */
final class TicketLookupEvent extends Model {
    /** @param array{'event_at'?: string, 'name': string, 'timezone'?: string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('TicketLookupEvent')); }
    /** When the event starts. Omitted when no date is set. Format: date-time.
     * @return ?string
     */
    public function getEventAt(): ?string { return $this->get('event_at'); }
    public function hasEventAt(): bool { return $this->has('event_at'); }
    /** The event name.
     * @return string
     */
    public function getName(): string { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** IANA time zone of the event. Omitted when no time zone is set.
     * @return ?string
     */
    public function getTimezone(): ?string { return $this->get('timezone'); }
    public function hasTimezone(): bool { return $this->has('timezone'); }
}
