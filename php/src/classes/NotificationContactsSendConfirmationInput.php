<?php
declare(strict_types=1);
namespace Flint;
/**
 * @internal
 *
 * @property-read string $notification_contact_id
 * @property-read array{}|object $body
 * Presence-aware input; omitted fields throw when accessed. */
final class NotificationContactsSendConfirmationInput extends Model {
    /** @param array{'notification_contact_id': string, 'body'?: array{}|object}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('NotificationContactsSendConfirmationInput')); }
    /** Flint notification contact ID. Must be a valid ID with prefix ntc_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. Example: "ntc_01KEZF7C005MC9B0Y6NM7HZDYE".
     * @return string
     * @throws SdkError When notification_contact_id is omitted; use hasNotificationContactId() or valueOrDefault().
     */
    public function getNotificationContactId(): string { return $this->get('notification_contact_id'); }
    public function hasNotificationContactId(): bool { return $this->has('notification_contact_id'); }
    /** The request body for: Send a notification contact confirmation. Example: {}.
     * @return array{}|object
     * @throws SdkError When body is omitted; use hasBody() or valueOrDefault().
     */
    public function getBody(): array|object { return $this->get('body'); }
    public function hasBody(): bool { return $this->has('body'); }
}
