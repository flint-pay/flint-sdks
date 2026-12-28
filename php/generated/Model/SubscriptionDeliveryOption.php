<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money|null $amount_money Price of one delivery with this method. Omitted unless `availability` is `available`.
 * @property-read 'available'|'unavailable'|'cannot_calculate'|string $availability Whether the method can serve the destination now.
 * @property-read bool $current True when this is the subscription's saved preferred delivery method, including when unavailable.
 * @property-read string $delivery_method_id ID of the delivery method.
 * @property-read string|null $description Buyer-facing description of the delivery method. Omitted when the method has none.
 * @property-read 'dependency_failure'|'timeout'|'malformed_response'|'callback_transport_failure'|'callback_circuit_open'|'callback_result_invalid'|'callback_unavailable'|'pricing_failure'|'schedule_failure'|'option_lifetime_too_short'|'geography_failure'|'routing_failure'|'invalid_configuration'|'invalid_buyer_input'|'address_verification_failed'|'address_could_not_be_verified'|string|null $failure_category Why Flint could not price or evaluate the method. Omitted when evaluation did not fail. Values can expand as delivery capabilities change.
 * @property-read string $name Buyer-facing name of the delivery method.
 * @property-read 'fixed'|'quoted'|string $price_type Whether the method charges a flat price or Flint works the price out for each delivery.
 * @property-read bool $selectable True when this method is offered, renewable, and currently serves the destination.
 * @property-read 'shipment'|'local_delivery'|string $type How the method delivers the items.
 * @property-read 'automatic_tax_origin_unsupported'|'dependency_revoked'|'destination_not_served'|'no_window_available'|'eligibility_no_match'|'method_type_not_allowed'|'pricing_unavailable'|'inventory_unavailable'|string|null $unavailable_reason Reason the method cannot serve this subscription destination. Values can expand as delivery capabilities change.
 */
class SubscriptionDeliveryOption extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'availability', 'current', 'delivery_method_id', 'description', 'failure_category', 'name', 'price_type', 'selectable', 'type', 'unavailable_reason'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
