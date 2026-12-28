<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $circuit_failure_count Consecutive callback failures since the last successful response.
 * @property-read 'closed'|'open'|'half_open'|string $circuit_state Whether Flint is currently calling the callback, based on recent failures.
 * @property-read \Flint\Model\DeliveryRateCallbackConfiguration $configuration Current settings of the rate callback.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $current_delivery_rate_callback_revision_id ID of the current revision. New quotes use it.
 * @property-read string $delivery_rate_callback_id Unique identifier for this delivery rate callback, prefixed `dcb_`.
 * @property-read string|null $delivery_revocation_id The revocation fencing this resource's own current revision. `null` when the current revision isn't revoked. It doesn't cover dependencies: a method can be unusable while this is `null` because its rate callback revision, signing key, or a Location's address is revoked. A revocation doesn't change `status`; publish a new revision to clear it.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read string $name Merchant-facing name of the rate callback.
 * @property-read list<'jwt'|'hmac'|string> $signing_methods Signing methods enabled for callback HTTP requests. jwt sends Authorization: Bearer with a Flint-signed token whose aud is this delivery_rate_callback_id; hmac sends webhook-signature and signing key IDs.
 * @property-read 'active'|'inactive'|'archived'|string $status Whether the rate callback is in use.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class DeliveryRateCallback extends \Flint\FlintObject
{
    protected const FIELDS = ['circuit_failure_count', 'circuit_state', 'configuration', 'created_at', 'current_delivery_rate_callback_revision_id', 'delivery_rate_callback_id', 'delivery_revocation_id', 'external_reference_id', 'name', 'signing_methods', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'configuration' => \Flint\Model\DeliveryRateCallbackConfiguration::class,
    ] + parent::TYPES;
}
