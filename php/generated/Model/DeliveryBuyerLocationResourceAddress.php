<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Address $address The buyer location as an address. Set only when `type` is `address`.
 * @property-read \Flint\Model\DeliveryCoordinateInput|null $coordinate The buyer location as a coordinate. Set only when `type` is `coordinate`.
 * @property-read 'address' $type Whether the buyer location is an address or a coordinate.
 */
class DeliveryBuyerLocationResourceAddress extends \Flint\FlintObject
{
    protected const FIELDS = ['address', 'coordinate', 'type'];
    protected const TYPES = [
        'address' => \Flint\Model\Address::class,
        'coordinate' => \Flint\Model\DeliveryCoordinateInput::class,
    ] + parent::TYPES;
}
