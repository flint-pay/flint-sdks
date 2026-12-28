<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $bundle_component_id ID of the bundle component these requirements apply to.
 * @property-read \Flint\Model\OrderLineItemFulfillmentProfile $profile Fulfillment requirements for this component.
 * @property-read int $quantity_per_line_item_unit Number of this component per unit of the order line item; fractional quantities are not supported.
 */
class OrderLineItemFulfillmentComponent extends \Flint\FlintObject
{
    protected const FIELDS = ['bundle_component_id', 'profile', 'quantity_per_line_item_unit'];
    protected const TYPES = [
        'profile' => \Flint\Model\OrderLineItemFulfillmentProfile::class,
    ] + parent::TYPES;
}
