<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $confirmed_at When the address was confirmed. Null when the recipient has yet to confirm.
 * @property-read string $created_at When Flint added the contact.
 * @property-read string $email The lowercase address. To change it, delete this contact and create another.
 * @property-read string|null $expires_at When a pending contact's confirmation link stops working and Flint deletes the contact. Sending a new confirmation moves this time. Null when the contact is confirmed or deleted.
 * @property-read string $notification_contact_id Flint notification contact ID.
 * @property-read 'each_order'|'daily_summary'|'off'|string $order_emails How often the address gets new-order emails once confirmed. Changes apply to new-order emails Flint has yet to send, including queued emails. This setting changes only new-order emails. Flint sends account alerts (paused payments or payouts, verification deadlines, disputes, and failed payouts), orders held for payment review, and the daily subscription shipment email to every confirmed contact whatever its value. Flint never emails test-mode orders.
 * @property-read 'pending'|'confirmed'|'deleted'|string $status Whether the recipient has confirmed the address or Flint has deleted the contact.
 */
class NotificationContact extends \Flint\FlintObject
{
    protected const FIELDS = ['confirmed_at', 'created_at', 'email', 'expires_at', 'notification_contact_id', 'order_emails', 'status'];
}
