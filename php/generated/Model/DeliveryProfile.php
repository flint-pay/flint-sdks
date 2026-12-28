<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\DeliveryProfileConfiguration $configuration Current delivery requirement and grouping policy.
 * @property-read string $created_at Time the profile was created.
 * @property-read string $current_delivery_profile_revision_id Immutable revision used for new line-item snapshots.
 * @property-read string $delivery_profile_id Stable delivery profile ID.
 * @property-read \Flint\Model\DeliveryProfileDiagnostics|null $diagnostics Read-only catalog and delivery-method compatibility diagnostics.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read bool $is_default True only when this profile is the current physical catalog default.
 * @property-read array<string, string>|null $metadata Caller-owned metadata.
 * @property-read string $name Merchant-facing profile name.
 * @property-read 'active'|'archived'|string $status Current profile lifecycle status.
 * @property-read \Flint\Model\DeliveryProfileUnconfiguredAssignment|null $unconfigured_assignment Progress of the profile's latest bulk assignment through `POST /v1/delivery-profiles/{delivery_profile_id}/assign-to-unconfigured`. `null` when the profile has never had one. Omitted when the response is a write response or a webhook object; retrieve and list responses include it. Flint updates it as the assignment's runs commit, without changing the profile's `version` or sending `delivery_profile.updated`; each batch's `product_variant.updated`, `product.updated`, and `bundle.updated` events report the items it assigned.
 * @property-read string $updated_at Time the profile last changed.
 * @property-read int $version Optimistic-concurrency version for profile writes.
 */
class DeliveryProfile extends \Flint\FlintObject
{
    protected const FIELDS = ['configuration', 'created_at', 'current_delivery_profile_revision_id', 'delivery_profile_id', 'diagnostics', 'external_reference_id', 'is_default', 'metadata', 'name', 'status', 'unconfigured_assignment', 'updated_at', 'version'];
    protected const TYPES = [
        'configuration' => \Flint\Model\DeliveryProfileConfiguration::class,
        'diagnostics' => \Flint\Model\DeliveryProfileDiagnostics::class,
        'metadata' => ['*' => null],
        'unconfigured_assignment' => \Flint\Model\DeliveryProfileUnconfiguredAssignment::class,
    ] + parent::TYPES;
}
