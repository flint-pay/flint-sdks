<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'email'|string $channel How Flint sends this notification. - `email`: Sends the notification to recipient_email.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read string|null $failed_at RFC3339 timestamp.
 * @property-read string|null $fulfillment_event_id ID of the fulfillment event that triggered the notification.
 * @property-read string $fulfillment_id ID of the fulfillment the notification is about.
 * @property-read string $fulfillment_notification_id Unique identifier for this fulfillment notification, prefixed `fnt_`.
 * @property-read array<string, string>|null $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read 'fulfillment_ready'|'fulfillment_dispatched'|'fulfillment_completed'|'fulfillment_canceled'|'fulfillment_failed'|'fulfillment_no_show'|'fulfillment_shipped'|'fulfillment_delivered'|'shipment_shipped'|'shipment_out_for_delivery'|'shipment_delivered'|'shipment_delivery_attempted'|'shipment_exception'|'shipment_returned'|string $notification_type The buyer update this notification communicates. - `fulfillment_ready`: The fulfillment is ready for pickup. - `fulfillment_dispatched`: The fulfillment was dispatched. - `fulfillment_completed`: The fulfillment was completed. - `fulfillment_canceled`: The fulfillment was canceled. - `fulfillment_failed`: The fulfillment failed. - `fulfillment_no_show`: A service appointment was missed. - `fulfillment_shipped`: The fulfillment was shipped. - `fulfillment_delivered`: The fulfillment was delivered. - `shipment_shipped`: A shipment was shipped. - `shipment_out_for_delivery`: A shipment is out for delivery. - `shipment_delivered`: A shipment was delivered. - `shipment_delivery_attempted`: A carrier attempted to deliver a shipment. - `shipment_exception`: A shipment has a delivery exception. - `shipment_returned`: A shipment was returned.
 * @property-read \Flint\Model\ExpandedOrderSummary|null $order Present only when `expand` includes `order`; `null` when expanded and there is no related order.
 * @property-read string $order_id ID of the order the notification is about.
 * @property-read string|null $package_id ID of the package the notification is about, when it concerns a package.
 * @property-read string|null $recipient_customer_id ID of the customer the notification was sent to.
 * @property-read string|null $recipient_email Email address the notification was sent to.
 * @property-read string|null $sent_at RFC3339 timestamp.
 * @property-read string|null $shipment_id ID of the shipment the notification is about, when it concerns a shipment.
 * @property-read 'pending'|'sent'|'failed'|'suppressed'|string $status Whether the notification's email is waiting to send, was sent, failed, or was suppressed.
 * @property-read 'source_suppressed'|'default_suppressed'|'recipient_missing'|'template_not_configured'|'merchant_managed_email'|'recipient_unsubscribed'|'sandbox_daily_limit_reached'|string|null $suppression_reason Why Flint chose not to send this notification. - `source_suppressed`: The originating request suppressed buyer messaging. - `default_suppressed`: The configured default suppressed buyer messaging. - `recipient_missing`: No usable recipient was available. - `template_not_configured`: No notification template was configured. - `merchant_managed_email`: The merchant's integration owns this email. - `recipient_unsubscribed`: The recipient opted out of this notification. - `sandbox_daily_limit_reached`: Not sent because the sandbox reached its daily limit of buyer emails to addresses outside your team. Send to a team address, or wait for the next UTC day.
 * @property-read 'fulfillment_status_updated'|'fulfillment_event_created'|string $trigger_type What created this notification. - `fulfillment_status_updated`: Created by a fulfillment status transition. - `fulfillment_event_created`: Created by a fulfillment timeline event.
 * @property-read string $updated_at RFC3339 timestamp.
 */
class FulfillmentNotification extends \Flint\FlintObject
{
    protected const FIELDS = ['channel', 'created_at', 'external_reference_id', 'failed_at', 'fulfillment_event_id', 'fulfillment_id', 'fulfillment_notification_id', 'metadata', 'notification_type', 'order', 'order_id', 'package_id', 'recipient_customer_id', 'recipient_email', 'sent_at', 'shipment_id', 'status', 'suppression_reason', 'trigger_type', 'updated_at'];
    protected const TYPES = [
        'metadata' => ['*' => null],
        'order' => \Flint\Model\ExpandedOrderSummary::class,
    ] + parent::TYPES;
}
