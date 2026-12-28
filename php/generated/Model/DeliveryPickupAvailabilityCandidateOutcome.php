<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\DeliveryAddressAdvisoryResource>|null $address_advisories Address verification results that affected this method. Omitted when there are none.
 * @property-read 'eligibility_context_invalid'|'eligibility_dependency_failure'|'pickup_method_unavailable'|'inventory_dependency_failure'|string|null $failure_category Why Flint could not calculate pickup availability and the action that can make calculation succeed. - `eligibility_context_invalid`: Create a new checkout session, then create a new quote. - `eligibility_dependency_failure`: Retry after the eligibility dependency recovers. - `pickup_method_unavailable`: Activate or choose an available pickup method. - `inventory_dependency_failure`: Retry after inventory availability and routing recover.
 * @property-read list<\Flint\Model\DeliveryInputRequirement>|null $input_requirements Inputs the method needs before Flint can price it. Set only when `type` is `input_required`.
 * @property-read bool|null $retryable Whether trying again later can succeed. Set only when `type` is `cannot_calculate`.
 * @property-read 'available'|'unavailable'|'input_required'|'cannot_calculate'|string $type What happened when Flint evaluated this delivery method.
 * @property-read 'eligibility_no_match'|'pickup_unavailable'|'inventory_unavailable'|string|null $unavailable_reason Why pickup is unavailable and the action that can make it eligible. - `eligibility_no_match`: Inspect eligibility_mismatches, then change the relevant buyer facts or method eligibility rule. - `pickup_unavailable`: Choose an available pickup method or location. - `inventory_unavailable`: The origin or pickup location cannot supply the requested inventory. Reduce the quantity, replenish inventory, or choose another origin or method.
 */
class DeliveryPickupAvailabilityCandidateOutcome extends \Flint\FlintObject
{
    protected const FIELDS = ['address_advisories', 'failure_category', 'input_requirements', 'retryable', 'type', 'unavailable_reason'];
    protected const TYPES = [
        'address_advisories' => [\Flint\Model\DeliveryAddressAdvisoryResource::class],
        'input_requirements' => [\Flint\Model\DeliveryInputRequirement::class],
    ] + parent::TYPES;
}
