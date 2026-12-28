<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type CreateNotificationContactRequest array{
 *   email: string, // Address to add. Flint stores it in lowercase and refuses surrounding whitespace.
 *   order_emails?: 'each_order'|'daily_summary'|'off', // How often the address gets new-order emails once confirmed. Changes apply to new-order emails Flint has yet to send, including queued emails. This setting changes only new-order emails. Flint sends account alerts (paused payments or payouts, verification deadlines, disputes, and failed payouts), orders held for payment review, and the daily subscription shipment email to every confirmed contact whatever its value. Flint never emails test-mode orders.
 * }
 * @phpstan-type UpdateNotificationContactRequest array{
 *   order_emails?: 'each_order'|'daily_summary'|'off', // How often the address gets new-order emails once confirmed. Changes apply to new-order emails Flint has yet to send, including queued emails. This setting changes only new-order emails. Flint sends account alerts (paused payments or payouts, verification deadlines, disputes, and failed payouts), orders held for payment review, and the daily subscription shipment email to every confirmed contact whatever its value. Flint never emails test-mode orders.
 * }
 * @phpstan-type SendNotificationContactConfirmationRequest array{
 * }
 */
final class NotificationContacts extends \Flint\Core\Service
{
    /**
     * List notification contacts
     *
     * @return \Flint\Page<\Flint\Model\NotificationContact>
     * @throws \Flint\FlintException
     */
    public function list(): \Flint\Page
    {
        return $this->api->call('GET /v1/notification-contacts', [], null, null);
    }

    /**
     * Create a notification contact
     *
     * @param CreateNotificationContactRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\NotificationContact
    {
        return $this->api->call('POST /v1/notification-contacts', [], $params, $idempotencyKey);
    }

    /**
     * Delete a notification contact
     *
     * @throws \Flint\FlintException
     */
    public function delete(string $notificationContactId, ?string $idempotencyKey = null): \Flint\Model\NotificationContact
    {
        return $this->api->call('DELETE /v1/notification-contacts/{notification_contact_id}', [$notificationContactId], null, $idempotencyKey);
    }

    /**
     * Get a notification contact
     *
     * @throws \Flint\FlintException
     */
    public function get(string $notificationContactId): \Flint\Model\NotificationContact
    {
        return $this->api->call('GET /v1/notification-contacts/{notification_contact_id}', [$notificationContactId], null, null);
    }

    /**
     * Update a notification contact
     *
     * @param UpdateNotificationContactRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $notificationContactId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\NotificationContact
    {
        return $this->api->call('PATCH /v1/notification-contacts/{notification_contact_id}', [$notificationContactId], $params, $idempotencyKey);
    }

    /**
     * Send a notification contact confirmation
     *
     * @param SendNotificationContactConfirmationRequest $params
     * @throws \Flint\FlintException
     */
    public function sendConfirmation(string $notificationContactId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\NotificationContact
    {
        return $this->api->call('POST /v1/notification-contacts/{notification_contact_id}/send-confirmation', [$notificationContactId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
