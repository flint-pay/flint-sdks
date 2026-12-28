<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $completed_at When the service was completed, in RFC3339 format.
 * @property-read string|null $notes Additional instructions or notes for performing the service.
 * @property-read string|null $scheduled_end_at Scheduled end of the service, in RFC3339 format.
 * @property-read string|null $scheduled_start_at Scheduled start of the service, in RFC3339 format.
 * @property-read string|null $timezone Timezone used to display the service appointment. Uses an IANA time zone name.
 */
class ServiceFulfillmentDetails extends \Flint\FlintObject
{
    protected const FIELDS = ['completed_at', 'notes', 'scheduled_end_at', 'scheduled_start_at', 'timezone'];
}
