<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $confirmed_at
 * @property-read string $created_at
 * @property-read string $email
 * @property-read string|null $expires_at
 * @property-read string $notification_contact_id
 * @property-read string $order_emails
 * @property-read string $status
 * Presence-aware response; omitted optional fields return null. */
final class NotificationContact extends Model {
    /** @param array{'confirmed_at': string|null, 'created_at': string, 'email': string, 'expires_at': string|null, 'notification_contact_id': string, 'order_emails': string, 'status': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('NotificationContact')); }
    /** When the address was confirmed. Null when the recipient has yet to confirm. Format: date-time.
     * @return string|null
     */
    public function getConfirmedAt(): string|null { return $this->get('confirmed_at'); }
    public function hasConfirmedAt(): bool { return $this->has('confirmed_at'); }
    /** When Flint added the contact. Format: date-time.
     * @return string
     */
    public function getCreatedAt(): string { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** The lowercase address. To change it, delete this contact and create another.
     * @return string
     */
    public function getEmail(): string { return $this->get('email'); }
    public function hasEmail(): bool { return $this->has('email'); }
    /** When a pending contact's confirmation link stops working and Flint deletes the contact. Sending a new confirmation moves this time. Null when the contact is confirmed or deleted. Format: date-time.
     * @return string|null
     */
    public function getExpiresAt(): string|null { return $this->get('expires_at'); }
    public function hasExpiresAt(): bool { return $this->has('expires_at'); }
    /** Flint notification contact ID.
     * @return string
     */
    public function getNotificationContactId(): string { return $this->get('notification_contact_id'); }
    public function hasNotificationContactId(): bool { return $this->has('notification_contact_id'); }
    /** How often the address gets new-order emails once confirmed. Changes apply to new-order emails Flint has yet to send, including queued emails. This setting changes only new-order emails. Flint sends account alerts (paused payments or payouts, verification deadlines, disputes, and failed payouts), orders held for payment review, and the daily subscription shipment email to every confirmed contact whatever its value. Flint never emails test-mode orders. Value enum: "each_order", "daily_summary", "off".
     * @return string
     */
    public function getOrderEmails(): string { return $this->get('order_emails'); }
    public function hasOrderEmails(): bool { return $this->has('order_emails'); }
    /** Whether the recipient has confirmed the address or Flint has deleted the contact. Value enum: "pending", "confirmed", "deleted".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
}
