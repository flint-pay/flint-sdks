<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $delivery_method_id ID of the delivery method.
 * @property-read string $delivery_method_revision_id ID of the method revision that was evaluated.
 * @property-read string|null $description Buyer-visible description of the method. Omitted when it has none.
 * @property-read int $display_position Position in which this method displays among the others. Lower values display first.
 * @property-read string $name Buyer-visible name of the method.
 * @property-read int|null $recommendation_priority Marks this method as recommended. Within each choice group, the available method with the lowest value is recommended and listed first. Ties go to the lower display_position, then the method ID. While a shipment or local delivery method that ranks higher still waits on the destination address, no method in the group is recommended. Null never recommends the method.
 * @property-read 'shipment'|'pickup'|'local_delivery'|string $type Delivery type of the method.
 */
class DeliveryQuoteMethodResource extends \Flint\FlintObject
{
    protected const FIELDS = ['delivery_method_id', 'delivery_method_revision_id', 'description', 'display_position', 'name', 'recommendation_priority', 'type'];
}
