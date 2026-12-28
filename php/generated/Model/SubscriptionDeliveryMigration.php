<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $completed_at RFC3339 timestamp.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read int $failed_count Subscriptions that could not be moved. See `failure_reason_counts`, or list the failures for each subscription.
 * @property-read list<\Flint\Model\SubscriptionDeliveryMigrationFailureReasonCount> $failure_reason_counts Failed subscriptions grouped by reason. Empty when none failed.
 * @property-read string $from_delivery_method_id ID of the delivery method the subscriptions moved away from.
 * @property-read int $moved_count Subscriptions now using the new method.
 * @property-read int $pending_count Subscriptions not yet moved or failed, including ones Flint is retrying.
 * @property-read 'pending'|'processing'|'completed'|string $status Progress of the delivery method migration across its subscriptions.
 * @property-read string $subscription_delivery_migration_id Unique identifier for this subscription delivery migration, prefixed `sdmig_`.
 * @property-read string|null $subscription_plan_id Plan the migration was limited to. Omitted when it covered every plan.
 * @property-read string $to_delivery_method_id ID of the delivery method the subscriptions move to.
 * @property-read int $total_count Number of active, paused, and past due subscriptions on the original method when the migration started.
 * @property-read string $updated_at RFC3339 timestamp.
 */
class SubscriptionDeliveryMigration extends \Flint\FlintObject
{
    protected const FIELDS = ['completed_at', 'created_at', 'failed_count', 'failure_reason_counts', 'from_delivery_method_id', 'moved_count', 'pending_count', 'status', 'subscription_delivery_migration_id', 'subscription_plan_id', 'to_delivery_method_id', 'total_count', 'updated_at'];
    protected const TYPES = [
        'failure_reason_counts' => [\Flint\Model\SubscriptionDeliveryMigrationFailureReasonCount::class],
    ] + parent::TYPES;
}
