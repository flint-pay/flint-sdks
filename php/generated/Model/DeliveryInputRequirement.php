<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\DeliveryInputConstraint $constraint The rules the input must follow.
 * @property-read list<string>|null $delivery_choice_group_ids Choice groups that need this input.
 * @property-read string $delivery_input_requirement_id Unique ID of this requirement.
 * @property-read list<string>|null $delivery_method_ids Delivery methods that need this input.
 * @property-read list<string>|null $delivery_option_ids Delivery options that need this input. Omitted when the requirement applies to the choice group or method as a whole.
 * @property-read 'destination_address'|'destination_address.line1'|'destination_address.line2'|'destination_address.city'|'destination_address.country'|'destination_address.state'|'destination_address.postal_code'|'buyer_location'|'buyer_location.address.line1'|'buyer_location.address.line2'|'buyer_location.address.city'|'buyer_location.address.country'|'buyer_location.address.state'|'buyer_location.address.postal_code'|'buyer_location.coordinate'|'pickup_location_id'|'recipient.name'|'recipient.email'|'recipient.phone'|'choices[].input.delivery_window_id'|'method_results'|string $field_path Request property to fill in, using the same path as error params. Array templates use [] in place of an index.
 * @property-read 'quote'|'selection'|'pickup_availability'|string $purpose When the input is needed.
 */
class DeliveryInputRequirement extends \Flint\FlintObject
{
    protected const FIELDS = ['constraint', 'delivery_choice_group_ids', 'delivery_input_requirement_id', 'delivery_method_ids', 'delivery_option_ids', 'field_path', 'purpose'];
    protected const TYPES = [
        'constraint' => \Flint\Model\DeliveryInputConstraint::class,
    ] + parent::TYPES;
}
