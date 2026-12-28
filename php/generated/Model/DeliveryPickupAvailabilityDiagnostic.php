<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'pickup_location_inactive'|'pickup_location_geography_unavailable'|'pickup_location_coordinate_missing'|'pickup_location_inventory_unavailable'|'pickup_location_dependency_failure'|string $code Stable reason a configured pickup location was left out of the results or cannot supply the order. - `pickup_location_inactive`: The Location is inactive, so it was left out. - `pickup_location_geography_unavailable`: The Location has no usable published geography, so it was left out. - `pickup_location_coordinate_missing`: The Location has no coordinate, so Flint left it out of the distance search. Set coordinate and coordinate_source on the Location. - `pickup_location_inventory_unavailable`: Flint skips this Location for orders with tracked items because inventory allocation is off. Items without tracked inventory need no allocation. - `pickup_location_dependency_failure`: Flint could not resolve the configured Location.
 * @property-read string $diagnostic_id ID to quote when you ask Flint about this diagnostic.
 * @property-read string $location_id ID of the Location that was evaluated.
 * @property-read string $occurred_at Time Flint recorded this diagnostic.
 * @property-read 'unavailable'|'cannot_calculate'|string $outcome What happened when Flint evaluated the method or Location.
 * @property-read 'review_configuration'|'retry'|string $recommended_action What the merchant can do to get an option.
 * @property-read bool $retryable Whether trying again later can succeed.
 * @property-read 'location'|string $scope What the diagnostic is about.
 * @property-read string $summary Plain-language explanation for the merchant.
 */
class DeliveryPickupAvailabilityDiagnostic extends \Flint\FlintObject
{
    protected const FIELDS = ['code', 'diagnostic_id', 'location_id', 'occurred_at', 'outcome', 'recommended_action', 'retryable', 'scope', 'summary'];
}
