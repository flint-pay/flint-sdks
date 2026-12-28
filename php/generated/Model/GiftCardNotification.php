<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read \Flint\Model\GiftCardNotificationDelivery|null $delivery Included on notification retrieval. Contains the most recent sending attempts and delivery events, newest first. A failed attempt describes the send call; use notification.status to determine whether acceptance remains unconfirmed.
 * @property-read string $gift_card_id ID of the gift card the notification is about.
 * @property-read string $gift_card_notification_id Unique identifier for this gift card notification, prefixed `gcn_`.
 * @property-read \Flint\Model\GiftCardNotificationRecipient $recipient Who the notification is sent to.
 * @property-read string|null $resend_of_notification_id ID of the earlier notification this one sends again.
 * @property-read string|null $sent_at RFC3339 timestamp.
 * @property-read 'scheduled'|'pending'|'sent'|'failed'|'unconfirmed'|'canceled'|string $status Where sending the notification stands. Read `delivery` for the attempts and email events behind it.
 * @property-read 'credential_rotated'|'merchant_not_ready'|'sandbox_daily_limit_reached'|null|string|null $status_reason Why the notification has its current status. credential_rotated means code rotation canceled an unsent notification for the previous code. merchant_not_ready means Flint canceled the email because the merchant's account couldn't send live email to buyers when it was due. sandbox_daily_limit_reached means your sandboxes reached their shared daily limit of buyer email recipients outside your team. Null when no reason applies.
 * @property-read list<'cancel'|string> $supported_actions Lifecycle actions accepted for this notification's stored state, independent of the caller's credentials. Empty when none are available.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class GiftCardNotification extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'delivery', 'gift_card_id', 'gift_card_notification_id', 'recipient', 'resend_of_notification_id', 'sent_at', 'status', 'status_reason', 'supported_actions', 'updated_at', 'version'];
    protected const TYPES = [
        'delivery' => \Flint\Model\GiftCardNotificationDelivery::class,
        'recipient' => \Flint\Model\GiftCardNotificationRecipient::class,
    ] + parent::TYPES;
}
