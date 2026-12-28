<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\InventoryRoutingSource|null $default_routing_source Where tracked demand is routed when a request omits `inventory_routing_source`: a fixed Location, an allocation policy, or one policy revision. It applies to orders, line items added to orders, quick pay invoices, payment links, subscription plans, inventory reservations, delivery previews, and shops. Orders, payment links, plans, and reservations store a default they used when created, so changing or clearing the default preserves their routing. A shop with no source uses the current settings. An explicit source always wins. When the default is null, orders, payment links, plans, and shops use the active Location in the current environment that has had inventory allocation enabled the longest. Links, plans, and shops resolve this Location again when used. If no Location is eligible, set a source or configure the default. Null when no merchant default is set.
 * @property-read int|null $low_stock_threshold Available quantity your team treats as low stock, zero or greater. The Dashboard shows this setting. It does not change allocation, filter API results, or send events.
 * @property-read array<string, \Flint\Model\InventoryOriginPolicy>|null $origin_policies Inventory failure handling keyed by order source: checkout, payment_link, shop, api, subscription, virtual_terminal, or default. The source-specific entry wins; default applies to the rest.
 */
class InventorySettings extends \Flint\FlintObject
{
    protected const FIELDS = ['default_routing_source', 'low_stock_threshold', 'origin_policies'];
    protected const TYPES = [
        'default_routing_source' => \Flint\Model\InventoryRoutingSource::class,
        'origin_policies' => ['*' => \Flint\Model\InventoryOriginPolicy::class],
    ] + parent::TYPES;
}
