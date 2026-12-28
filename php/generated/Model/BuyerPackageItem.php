<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $bundle_component_id Bundle component packed in this package. Look it up in the order line's bundle_components.
 * @property-read string $order_id Order containing the allocated line item.
 * @property-read string $order_line_item_id Order line packed in this package.
 * @property-read string $package_id Package containing this item.
 * @property-read string $package_item_id Flint ID for this package allocation.
 * @property-read int $quantity Quantity in order line units, or in component units when bundle_component_id is present; fractional quantities are not supported.
 */
class BuyerPackageItem extends \Flint\FlintObject
{
    protected const FIELDS = ['bundle_component_id', 'order_id', 'order_line_item_id', 'package_id', 'package_item_id', 'quantity'];
}
