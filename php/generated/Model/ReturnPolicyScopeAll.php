<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read mixed $category_handles Handles of catalog categories. An item matches when any of its categories is listed. Up to 100 values.
 * @property-read mixed $channel_types Order origins the policy covers: `checkout`, `payment_link`, `shop`, `virtual_terminal`, `api`, or `subscription`. Up to 100 values.
 * @property-read mixed $location_ids IDs of the Locations the item was fulfilled from. Up to 100 values.
 * @property-read 'all'|string $match_type all covers every item and requires every selector to be empty. include covers only what the selectors name and requires at least one nonempty selector.
 * @property-read mixed $product_ids IDs of the products the policy covers. Up to 100 values.
 * @property-read mixed $variant_ids IDs of the variants the policy covers. Up to 100 values.
 */
class ReturnPolicyScopeAll extends \Flint\FlintObject
{
    protected const FIELDS = ['category_handles', 'channel_types', 'location_ids', 'match_type', 'product_ids', 'variant_ids'];
}
