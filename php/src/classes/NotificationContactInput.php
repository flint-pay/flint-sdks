<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|\DateTimeInterface|null $confirmed_at
 * @property-read string|\DateTimeInterface $created_at
 * @property-read string $email
 * @property-read string|\DateTimeInterface|null $expires_at
 * @property-read string $notification_contact_id
 * @property-read string $order_emails
 * @property-read string $status
 * Presence-aware input; omitted fields throw when accessed. */
final class NotificationContactInput extends Model {
    /** @param array{'confirmed_at': string|\DateTimeInterface|null, 'created_at': string|\DateTimeInterface, 'email': string, 'expires_at': string|\DateTimeInterface|null, 'notification_contact_id': string, 'order_emails': string, 'status': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('NotificationContactInput')); }
    /** When the address was confirmed. Null when the recipient has yet to confirm. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface|null
     * @throws SdkError When confirmed_at is omitted; use hasConfirmedAt() or valueOrDefault().
     */
    public function getConfirmedAt(): string|\DateTimeInterface|null { return $this->get('confirmed_at'); }
    public function hasConfirmedAt(): bool { return $this->has('confirmed_at'); }
    /** When Flint added the contact. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When created_at is omitted; use hasCreatedAt() or valueOrDefault().
     */
    public function getCreatedAt(): string|\DateTimeInterface { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** The lowercase address. To change it, delete this contact and create another.
     * @return string
     * @throws SdkError When email is omitted; use hasEmail() or valueOrDefault().
     */
    public function getEmail(): string { return $this->get('email'); }
    public function hasEmail(): bool { return $this->has('email'); }
    /** When a pending contact's confirmation link stops working and Flint deletes the contact. Sending a new confirmation moves this time. Null when the contact is confirmed or deleted. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface|null
     * @throws SdkError When expires_at is omitted; use hasExpiresAt() or valueOrDefault().
     */
    public function getExpiresAt(): string|\DateTimeInterface|null { return $this->get('expires_at'); }
    public function hasExpiresAt(): bool { return $this->has('expires_at'); }
    /** Flint notification contact ID. Example: "ntc_01KEZF7C005MC9B0Y6NM7HZDYE".
     * @return string
     * @throws SdkError When notification_contact_id is omitted; use hasNotificationContactId() or valueOrDefault().
     */
    public function getNotificationContactId(): string { return $this->get('notification_contact_id'); }
    public function hasNotificationContactId(): bool { return $this->has('notification_contact_id'); }
    /** How often the address gets new-order emails once confirmed. Changes apply to new-order emails Flint has yet to send, including queued emails. This setting changes only new-order emails. Flint sends account alerts (paused payments or payouts, verification deadlines, disputes, and failed payouts), orders held for payment review, and the daily subscription shipment email to every confirmed contact whatever its value. Flint never emails test-mode orders. Value enum: "each_order", "daily_summary", "off".
     * @return string
     * @throws SdkError When order_emails is omitted; use hasOrderEmails() or valueOrDefault().
     */
    public function getOrderEmails(): string { return $this->get('order_emails'); }
    public function hasOrderEmails(): bool { return $this->has('order_emails'); }
    /** Whether the recipient has confirmed the address or Flint has deleted the contact. Value enum: "pending", "confirmed", "deleted".
     * @return string
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
}
