<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $evaluated_at Time Flint evaluated pickup availability.
 * @property-read 'complete'|'incomplete'|'degraded'|string $evaluation_status How completely Flint evaluated the pickup Locations.
 * @property-read list<\Flint\Model\DeliveryInputRequirement> $input_requirements Inputs the pickup methods need before Flint can evaluate them.
 * @property-read list<\Flint\Model\DeliveryPickupAvailabilityLocationResource> $locations Up to 25 pickup locations, nearest first when Flint can place the buyer location, otherwise in the order the pickup methods list them.
 * @property-read list<\Flint\Model\DeliveryPickupAvailabilityDiagnostic>|null $merchant_diagnostics Configured Locations the search left out, and listed Locations that cannot supply the order's tracked items. Always present with an API key or dashboard credential as an array, including when empty.
 * @property-read 'pickup_locations'|string $mode The delivery question this preview answers. - `pickup_locations`: Lists the checkout session's pickup locations and whether each can supply its items.
 */
class DeliveryPickupAvailability extends \Flint\FlintObject
{
    protected const FIELDS = ['evaluated_at', 'evaluation_status', 'input_requirements', 'locations', 'merchant_diagnostics', 'mode'];
    protected const TYPES = [
        'input_requirements' => [\Flint\Model\DeliveryInputRequirement::class],
        'locations' => [\Flint\Model\DeliveryPickupAvailabilityLocationResource::class],
        'merchant_diagnostics' => [\Flint\Model\DeliveryPickupAvailabilityDiagnostic::class],
    ] + parent::TYPES;
}
