<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\DeliveryMethodConfiguration $configuration Current eligibility, pricing, origin, estimate, and tax configuration.
 * @property-read string $created_at Time the method was created.
 * @property-read string $current_delivery_method_revision_id Immutable revision currently used for new quotes.
 * @property-read string $delivery_method_id Stable delivery method ID.
 * @property-read string|null $delivery_revocation_id The revocation fencing this resource's own current revision. `null` when the current revision isn't revoked. It doesn't cover dependencies: a method can be unusable while this is `null` because its rate callback revision, signing key, or a Location's address is revoked. A revocation doesn't change `status`; publish a new revision to clear it.
 * @property-read string|null $description Optional buyer-facing description.
 * @property-read int $display_position Ascending display order among methods.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read array<string, string>|null $metadata Caller-owned metadata.
 * @property-read string $name Merchant-facing method name.
 * @property-read int|null $recommendation_priority Marks this method as recommended. Within each choice group, the available method with the lowest value is recommended and listed first. Ties go to the lower display_position, then the method ID. While a shipment or local delivery method that ranks higher still waits on the destination address, no method in the group is recommended. Null never recommends the method.
 * @property-read 'active'|'inactive'|'archived'|string $status Current method lifecycle status.
 * @property-read \Flint\Model\SubscriptionCounts $subscription_counts How many subscriptions use this method, by status.
 * @property-read 'shipment'|'local_delivery'|'pickup'|string $type Delivery mode this method offers.
 * @property-read string $updated_at Time the method last changed.
 * @property-read int $version Optimistic-concurrency version for method writes.
 */
class DeliveryMethod extends \Flint\FlintObject
{
    protected const FIELDS = ['configuration', 'created_at', 'current_delivery_method_revision_id', 'delivery_method_id', 'delivery_revocation_id', 'description', 'display_position', 'external_reference_id', 'metadata', 'name', 'recommendation_priority', 'status', 'subscription_counts', 'type', 'updated_at', 'version'];
    protected const TYPES = [
        'configuration' => \Flint\Model\DeliveryMethodConfiguration::class,
        'metadata' => ['*' => null],
        'subscription_counts' => \Flint\Model\SubscriptionCounts::class,
    ] + parent::TYPES;
}
