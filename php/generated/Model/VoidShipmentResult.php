<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\Package> $packages The shipment's packages after the void, each with status `voided`. Packages that were already voided are included.
 * @property-read \Flint\Model\Shipment $shipment The shipment after the void, with status `voided`.
 */
class VoidShipmentResult extends \Flint\FlintObject
{
    protected const FIELDS = ['packages', 'shipment'];
    protected const TYPES = [
        'packages' => [\Flint\Model\Package::class],
        'shipment' => \Flint\Model\Shipment::class,
    ] + parent::TYPES;
}
