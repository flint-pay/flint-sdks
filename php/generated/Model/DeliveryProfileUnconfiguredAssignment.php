<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $accepted_at Time Flint accepted the assignment request.
 * @property-read int $bundle_components_remaining About how many bundle components the assignment hasn't reached yet, starting from those without a delivery profile when Flint accepted the request. Flint updates it between runs of batches, about every 10 seconds, so it can lag behind, and it is 0 once the assignment is `completed`.
 * @property-read 'superseded'|'delivery_profile_archived'|string|null $cancellation_reason Why the assignment was canceled. Omitted when `status` isn't `canceled`.
 * @property-read string|null $completed_at Time the assignment reached `completed`, `canceled`, or `failed`. Omitted when `status` is `processing`.
 * @property-read 'assignment_failed'|string|null $failure_reason Why the assignment failed. Omitted when `status` isn't `failed`.
 * @property-read int $product_variants_remaining About how many physical product variants the assignment hasn't reached yet, starting from those without a delivery profile when Flint accepted the request. Flint updates it between runs of batches, about every 10 seconds, so it can lag behind, and it is 0 once the assignment is `completed`.
 * @property-read 'processing'|'completed'|'canceled'|'failed'|string $status Progress of the assignment. Poll the profile until it is no longer `processing`.
 */
class DeliveryProfileUnconfiguredAssignment extends \Flint\FlintObject
{
    protected const FIELDS = ['accepted_at', 'bundle_components_remaining', 'cancellation_reason', 'completed_at', 'failure_reason', 'product_variants_remaining', 'status'];
}
