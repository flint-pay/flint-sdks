<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $api_version A dated API version pins this endpoint. The value default follows the endpoint owner's merchant default at delivery time, including retries. Deliveries never use a newer version than the event's recorded version.
 * @property-read string|null $api_version_changed_at When api_version last changed.
 * @property-read string|null $api_version_previous The explicit version this endpoint used before its last upgrade. Present for up to 30 days while that version is supported. To roll back, send it as api_version.
 * @property-read string|null $api_version_rollback_expires_at When the 30-day rollback offer for api_version_previous expires. You can still set any supported version afterward.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read \Flint\Model\ResourceReference|null $created_by The API key, user, partner app, or workload identity that created this endpoint. An API key creator can belong to another mode, such as a live key that creates a sandbox endpoint. Absent when the creator is unavailable, including endpoints created before attribution was recorded.
 * @property-read string|null $description Your description of this endpoint. Omitted when none is set.
 * @property-read list<string> $enabled_events Subscribed event types. ["*"] includes every type the endpoint's event_sources deliver, including types added later; * is not available with installed_merchants. Stored subscriptions map previous names permanently and drop removed names on read. Empty when no current subscriptions remain. See the [changelog](/changelog).
 * @property-read list<'merchant'|'partner_app'|'installed_merchants'|string>|null $event_sources Event sources this endpoint receives. Defaults to merchant. Use partner_app for app lifecycle events and installed_merchants for events from merchants that installed the partner app.
 * @property-read list<'test'|'live'|string>|null $installed_merchant_modes Modes of installed-merchant events this endpoint receives. Required when event_sources includes installed_merchants and omitted otherwise. Partner app lifecycle events are delivered regardless of these modes.
 * @property-read string|null $partner_app_id Partner app that owns partner_app or installed_merchants event sources.
 * @property-read string|null $partner_app_install_id The connected app install this endpoint is linked to. The endpoint is deleted when that install is revoked or loses its grant for this endpoint's environment. Null when the endpoint is not linked to a connected app. Never changes.
 * @property-read string|null $previous_secret_expires_at When the replaced signing secret stops signing deliveries. Present only during a rotation overlap. Until then each delivery carries a signature from both secrets.
 * @property-read list<'jwt'|'hmac'|string> $signing_methods Methods Flint uses to sign deliveries to this endpoint.
 * @property-read 'active'|'inactive'|'deleted'|string $status Availability of this endpoint. Deleted is returned only by DELETE.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read string $url Public HTTPS URL that receives webhook deliveries.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 * @property-read string $webhook_endpoint_id Unique identifier for this webhook endpoint, prefixed `whep_`.
 */
class WebhookEndpoint extends \Flint\FlintObject
{
    protected const FIELDS = ['api_version', 'api_version_changed_at', 'api_version_previous', 'api_version_rollback_expires_at', 'created_at', 'created_by', 'description', 'enabled_events', 'event_sources', 'installed_merchant_modes', 'partner_app_id', 'partner_app_install_id', 'previous_secret_expires_at', 'signing_methods', 'status', 'updated_at', 'url', 'version', 'webhook_endpoint_id'];
    protected const TYPES = [
        'created_by' => \Flint\Model\ResourceReference::class,
    ] + parent::TYPES;
}
