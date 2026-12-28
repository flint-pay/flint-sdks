<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<'shipment'|'pickup'|'local_delivery'|'digital'|'service'|string>|null $allowed_types Required as a non-empty unique list when requirement is required. quote accepts shipment, pickup, and local_delivery. manual accepts digital and service.
 * @property-read 'combine_when_compatible'|'separate_profile'|'separate_line_item'|'fulfill_alone'|string|null $combination_policy Required for quote resolution and forbidden when requirement is none or resolution_mode is manual. Controls which delivery obligations can share a choice group.
 * @property-read \Flint\Model\DeliveryProfileOriginPolicy|null $origin_policy Required for quote resolution and forbidden for none or manual resolution. fixed_location requires location_id. inventory_routing forbids location_id and applies only to tracked inventory. method_origin forbids location_id.
 * @property-read 'none'|'required'|string $requirement Whether delivery planning applies. none forbids every other configuration field. required also requires resolution_mode and allowed_types, plus the fields required by that resolution mode.
 * @property-read 'quote'|'manual'|string|null $resolution_mode Required when requirement is required. quote plans physical delivery and requires origin_policy, combination_policy, and splitting_policy. manual supports digital and service items and forbids physical planning fields.
 * @property-read 'whole_line_item'|'quantity_split_allowed'|string|null $splitting_policy Required for quote resolution and forbidden when requirement is none or resolution_mode is manual. Controls whether a line item quantity can be split across delivery assignments.
 */
class DeliveryProfileConfiguration extends \Flint\FlintObject
{
    protected const FIELDS = ['allowed_types', 'combination_policy', 'origin_policy', 'requirement', 'resolution_mode', 'splitting_policy'];
    protected const TYPES = [
        'origin_policy' => \Flint\Model\DeliveryProfileOriginPolicy::class,
    ] + parent::TYPES;
}
