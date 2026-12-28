<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $assigned_bundle_count Number of bundles currently assigned to the category.
 * @property-read int $assigned_product_count Number of products currently assigned to the category.
 * @property-read string $category_id Stable identifier of the category.
 * @property-read string $created_at When this resource was created, as an RFC3339 timestamp.
 * @property-read string|null $description Description of the category.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read string $handle Immutable handle used to assign this category to products and bundles.
 * @property-read string $merchant_id Identifier of the merchant that owns this resource.
 * @property-read array<string, string>|null $metadata Caller-owned metadata stored on this resource.
 * @property-read string $name Category name shown to buyers.
 * @property-read 'active'|'deleted'|string $status Category lifecycle status. Active categories can be assigned; deleted is returned only by DELETE.
 * @property-read int $targeting_reference_count Number of promotions, return reasons, return policies, earning rules on unarchived loyalty programs, and unarchived loyalty rewards that reference this category. A return policy counts once if any of its versions references the category. Deleting the category is refused with `409 RESOURCE_IN_USE` while this or `assigned_product_count` or `assigned_bundle_count` is above zero.
 * @property-read string $updated_at When this resource last changed, as an RFC3339 timestamp.
 * @property-read int $version Persisted owned-state version. Clock-based availability and expanded resources do not advance this counter.
 */
class Category extends \Flint\FlintObject
{
    protected const FIELDS = ['assigned_bundle_count', 'assigned_product_count', 'category_id', 'created_at', 'description', 'external_reference_id', 'handle', 'merchant_id', 'metadata', 'name', 'status', 'targeting_reference_count', 'updated_at', 'version'];
    protected const TYPES = [
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}
