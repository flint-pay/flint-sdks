<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   gift_card_id?: string, // Exact, case-sensitive filter.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'canceled'|'failed'|'pending'|'scheduled'|'sent'|'unconfirmed'>, // Exact, case-sensitive filter. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type GiftCardNotificationRecipient array{
 *   email: string, // Email address the notification is sent to. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   message?: string, // Message included in the notification.
 *   name?: string, // Name of the person the notification is addressed to. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   send_at?: string|\DateTimeInterface, // Optional whole-second send time between now and 90 days from now.
 * }
 * @phpstan-type CreateGiftCardNotificationRequest array{
 *   gift_card_id: string, // ID of the gift card the notification is about.
 *   recipient: GiftCardNotificationRecipient, // Who the notification is sent to.
 *   resend_of_notification_id?: string, // ID of the earlier notification this one sends again.
 * }
 * @phpstan-type CancelGiftCardNotificationRequest array{
 * }
 */
final class GiftCardNotifications extends \Flint\Core\Service
{
    /**
     * List gift card notifications
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\GiftCardNotification>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/gift-card-notifications', [], $params, null);
    }

    /**
     * Send a gift card notification
     *
     * @param CreateGiftCardNotificationRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\GiftCardNotification
    {
        return $this->api->call('POST /v1/gift-card-notifications', [], $params, $idempotencyKey);
    }

    /**
     * Get a gift card notification
     *
     * @throws \Flint\FlintException
     */
    public function get(string $giftCardNotificationId): \Flint\Model\GiftCardNotification
    {
        return $this->api->call('GET /v1/gift-card-notifications/{gift_card_notification_id}', [$giftCardNotificationId], null, null);
    }

    /**
     * Cancel a gift card notification
     *
     * @param CancelGiftCardNotificationRequest $params
     * @throws \Flint\FlintException
     */
    public function cancel(string $giftCardNotificationId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\GiftCardNotification
    {
        return $this->api->call('POST /v1/gift-card-notifications/{gift_card_notification_id}/cancel', [$giftCardNotificationId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
