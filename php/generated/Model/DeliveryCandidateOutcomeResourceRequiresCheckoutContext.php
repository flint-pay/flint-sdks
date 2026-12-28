<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\DeliveryAddressAdvisoryResource>|null $address_advisories Address verification results that affected this method. Omitted when there are none.
 * @property-read \Flint\Model\Money|null $expected_amount_money The delivery charge this method will quote once its input_requirements are met, when the charge does not depend on them. Only present on input_required outcomes with fixed pricing. Pickup candidates report it only when every pickup method that could serve the choice group has fixed pricing and the same amount. Omitted when unknown; never included in order amounts. Pickup-location previews do not carry this field.
 * @property-read 'dependency_failure'|'timeout'|'malformed_response'|'callback_transport_failure'|'callback_circuit_open'|'callback_result_invalid'|'callback_unavailable'|'pricing_failure'|'schedule_failure'|'option_lifetime_too_short'|'geography_failure'|'routing_failure'|'invalid_configuration'|'invalid_buyer_input'|'address_verification_failed'|'address_could_not_be_verified'|string|null $failure_category Why Flint could not calculate the method and the action that can make calculation succeed. - `dependency_failure`: Retry after the dependent service recovers. - `timeout`: Retry after the timed-out dependency recovers. - `malformed_response`: Fix the callback response so it matches the documented response schema, then retry. - `callback_transport_failure`: Restore callback DNS, TLS, network connectivity, and response timing, then retry. - `callback_circuit_open`: Restore the callback and wait for circuit recovery before retrying. - `callback_result_invalid`: Fix the callback result fields or values identified by the callback logs, then retry. - `callback_unavailable`: Retry when callback capacity is available, restore the configured callback endpoint, or choose a non-callback pricing strategy. - `pricing_failure`: Fix the method pricing configuration or matching rate, then retry. - `schedule_failure`: Fix the method schedule, timezone, or requested window, then retry. - `option_lifetime_too_short`: Lower the method's minimum option lifetime below the quote's remaining lifetime. A quote for a cart with tracked inventory lasts just under 5 minutes. - `geography_failure`: Fix the destination, origin, or geographic configuration, then retry. - `routing_failure`: Fix inventory routing or origin assignment, then retry. - `invalid_configuration`: Correct the invalid delivery configuration identified by diagnostics, then retry. - `invalid_buyer_input`: Correct the buyer input identified by the outcome, then retry. - `address_verification_failed`: Correct the address fields rejected by verification, then retry. - `address_could_not_be_verified`: Confirm or correct the address, or retry when address verification is available.
 * @property-read list<\Flint\Model\DeliveryInputRequirement>|null $input_requirements Inputs the method needs before Flint can price it. Set only when `type` is `input_required`.
 * @property-read \Flint\Model\DeliveryOptionProjection|null $option The option the method produced. Set only when `type` is `available`.
 * @property-read bool|null $retryable Whether trying again later can succeed. Set only when `type` is `cannot_calculate`.
 * @property-read 'requires_checkout_context'|string $type What happened when Flint evaluated this delivery method.
 * @property-read 'automatic_tax_origin_unsupported'|'dependency_revoked'|'destination_not_served'|'pickup_unavailable'|'no_window_available'|'eligibility_no_match'|'method_type_not_allowed'|'pricing_unavailable'|'inventory_unavailable'|string|null $unavailable_reason Why the method is unavailable and the action that can make it eligible. - `automatic_tax_origin_unsupported`: Automatic tax requires a US fulfillment origin. Choose a method that uses a US location, or use external tax. - `dependency_revoked`: The method revision or a dependency was revoked. Publish a corrected revision, rotate the callback signing secret, or choose another method. - `destination_not_served`: Use a destination covered by this method or choose another method. - `pickup_unavailable`: Choose an available pickup method or location. - `no_window_available`: Choose another offered window or a method with availability for the requested time. - `eligibility_no_match`: Inspect eligibility_mismatches, then change the relevant buyer facts or method eligibility rule. - `method_type_not_allowed`: Choose a method type allowed by every line item in the choice group. - `pricing_unavailable`: Add or activate a matching rate, or provide the required caller-supplied price. - `inventory_unavailable`: The origin or pickup location cannot supply the requested inventory. Reduce the quantity, replenish inventory, or choose another origin or method.
 */
class DeliveryCandidateOutcomeResourceRequiresCheckoutContext extends \Flint\FlintObject
{
    protected const FIELDS = ['address_advisories', 'expected_amount_money', 'failure_category', 'input_requirements', 'option', 'retryable', 'type', 'unavailable_reason'];
    protected const TYPES = [
        'address_advisories' => [\Flint\Model\DeliveryAddressAdvisoryResource::class],
        'expected_amount_money' => \Flint\Model\Money::class,
        'input_requirements' => [\Flint\Model\DeliveryInputRequirement::class],
        'option' => \Flint\Model\DeliveryOptionProjection::class,
    ] + parent::TYPES;
}
