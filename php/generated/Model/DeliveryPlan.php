<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $complete_by_at RFC3339 timestamp.
 * @property-read string|null $first_arrival_at RFC3339 timestamp.
 * @property-read int|null $planned_delivery_count Number of deliveries the plan makes.
 * @property-read 'single_delivery'|'multiple_deliveries'|string $type Whether the items arrive together.
 */
class DeliveryPlan extends \Flint\FlintObject
{
    protected const FIELDS = ['complete_by_at', 'first_arrival_at', 'planned_delivery_count', 'type'];
}
