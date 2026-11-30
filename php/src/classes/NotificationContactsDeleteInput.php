<?php
declare(strict_types=1);
namespace Flint;
/**
 * @internal
 *
 * @property-read string $notification_contact_id
 * Presence-aware input; omitted fields throw when accessed. */
final class NotificationContactsDeleteInput extends Model {
    /** @param array{'notification_contact_id': string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('NotificationContactsDeleteInput')); }
    /** Flint notification contact ID. Must be a valid ID with prefix ntc_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. Example: "ntc_01KEZF7C005MC9B0Y6NM7HZDYE".
     * @return string
     * @throws SdkError When notification_contact_id is omitted; use hasNotificationContactId() or valueOrDefault().
     */
    public function getNotificationContactId(): string { return $this->get('notification_contact_id'); }
    public function hasNotificationContactId(): bool { return $this->has('notification_contact_id'); }
}
