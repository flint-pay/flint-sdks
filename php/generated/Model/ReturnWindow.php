<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $duration_seconds Length of the window in seconds, above 0 and at most 158,112,000 (1,830 days).
 * @property-read 'fulfilled'|'delivered'|'picked_up'|'service_completed'|string $starts_at_event The fulfillment event the window counts from.
 */
class ReturnWindow extends \Flint\FlintObject
{
    protected const FIELDS = ['duration_seconds', 'starts_at_event'];
}
