<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $barcode Barcode assigned to this sellable item.
 * @property-read string $bundle_id Stable identifier of the bundle.
 * @property-read list<\Flint\Model\CategoryReference> $categories Always present. Empty collections are returned as [].
 * @property-read int $component_count Number of components in the bundle.
 * @property-read list<\Flint\Model\BundleComponent> $components The bundle's components in position order, on every bundle response including list rows. [] only when the bundle has no components.
 * @property-read string|null $created_at When this resource was created, as an RFC3339 timestamp.
 * @property-read 'configured'|'action_required'|'not_applicable'|string $delivery_configuration_status Delivery readiness aggregated across the bundle's components. A bundle with no components reports `not_applicable`.
 * @property-read string|null $description Description of the bundle shown to buyers.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read list<\Flint\Model\ImageAttachment> $images Images attached to this resource, in display order. The first image is primary.
 * @property-read \Flint\Model\InventoryAvailability|null $inventory_availability Stock availability for one order line, returned on bundle reads and list rows. `available_quantity` counts whole bundles, up to 9,999 bundles and 9,999 license keys on the line. Flint routes tracked components together and checks each license key pool against the total quantity its components need per bundle. Both generated and pool-backed keys count toward the line's key limit. `status` is `routing_source_required` if tracked components need a usable routing source, `not_tracked` if no component tracks inventory or uses a license key pool, `out_of_stock` if the available quantity is zero, `low_stock` if at least one bundle is available and any pool is at or below its low-stock threshold, and `in_stock` otherwise. `inventory_routing_source` reports the source evaluated for tracked components and is `null` when there are none. Reading availability holds no stock and has no effect on `version`. Write responses and webhooks omit this field. See `is_available_for_sale` for sale status.
 * @property-read bool $is_available_for_sale Whether the bundle can be sold now: it is `active`, has at least one component, every component's variant and product are `active`, and `delivery_configuration_status` isn't `action_required`. Stock isn't considered.
 * @property-read string|null $merchant_id Identifier of the merchant that owns this resource.
 * @property-read array<string, string>|null $metadata Caller-owned metadata stored on this resource.
 * @property-read \Flint\Model\ModifierSet|null $modifier_set Attached modifier set, included when expand=modifier_set is requested. Requires commerce.catalog.read in addition to the resource's read scope. Present only when `expand` includes `modifier_set`; `null` when expanded and there is no related modifier set.
 * @property-read string|null $modifier_set_id ID of the modifier set attached to the bundle. `null` when no modifier set is attached.
 * @property-read string $name Bundle name shown to buyers.
 * @property-read string|null $sku Stock keeping unit assigned to this sellable item.
 * @property-read 'active'|'inactive'|'archived'|string $status Bundle lifecycle status. Archived bundles remain readable and cannot be edited.
 * @property-read \Flint\Model\Money $unit_price_money Price charged for one unit, in the currency's smallest unit.
 * @property-read string|null $updated_at When this resource last changed, as an RFC3339 timestamp.
 * @property-read int $version Current resource version. Send it as expected_version to reject a write if the resource has changed.
 */
class Bundle extends \Flint\FlintObject
{
    protected const FIELDS = ['barcode', 'bundle_id', 'categories', 'component_count', 'components', 'created_at', 'delivery_configuration_status', 'description', 'external_reference_id', 'images', 'inventory_availability', 'is_available_for_sale', 'merchant_id', 'metadata', 'modifier_set', 'modifier_set_id', 'name', 'sku', 'status', 'unit_price_money', 'updated_at', 'version'];
    protected const TYPES = [
        'categories' => [\Flint\Model\CategoryReference::class],
        'components' => [\Flint\Model\BundleComponent::class],
        'images' => [\Flint\Model\ImageAttachment::class],
        'inventory_availability' => \Flint\Model\InventoryAvailability::class,
        'metadata' => ['*' => null],
        'modifier_set' => \Flint\Model\ModifierSet::class,
        'unit_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
