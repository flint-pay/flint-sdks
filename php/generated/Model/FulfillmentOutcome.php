<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $notes Additional notes about the fulfillment outcome.
 * @property-read string $occurred_at Time the terminal outcome occurred.
 * @property-read 'no_show'|string $outcome_type Recorded fulfillment outcome, such as a missed service appointment.
 * @property-read 'customer_no_show'|'provider_no_show'|'location_unavailable'|'scheduling_error'|'other'|string $reason Machine-readable reason for the recorded outcome.
 */
class FulfillmentOutcome extends \Flint\FlintObject
{
    protected const FIELDS = ['notes', 'occurred_at', 'outcome_type', 'reason'];
}
