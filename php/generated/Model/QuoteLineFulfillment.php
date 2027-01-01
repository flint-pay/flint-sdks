<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<string>|null $allowed_types Fulfillment types allowed for this item. Send a non-empty unique list when `requirement` is `required`. `quote` accepts shipment, pickup, and local_delivery. `manual` accepts digital and service.
 * @property-read 'combine_when_compatible'|'separate_profile'|'separate_line_item'|'fulfill_alone'|string|null $combination_policy Controls which delivery obligations can share a choice group. Required for `quote` resolution; not accepted when `requirement` is `none` or `resolution_mode` is `manual`.
 * @property-read \Flint\Model\LineItemFulfillmentOriginInput|null $origin_policy Where the item ships from. Required for `quote` resolution; not accepted for `none` or `manual` resolution.
 * @property-read 'none'|'required'|string $requirement Whether this item needs fulfillment. `none` forbids every other fulfillment field.
 * @property-read 'quote'|'manual'|string|null $resolution_mode `quote` means a delivery quote, the way an order plans delivery at checkout. It is unrelated to this quote. Flint makes no delivery quote for a quote's order; the seller delivers it.
 * @property-read 'whole_line_item'|'quantity_split_allowed'|string|null $splitting_policy Controls whether a line item's quantity can be split across delivery assignments. Required for `quote` resolution; not accepted when `requirement` is `none` or `resolution_mode` is `manual`.
 */
class QuoteLineFulfillment extends \Flint\FlintObject
{
    protected const FIELDS = ['allowed_types', 'combination_policy', 'origin_policy', 'requirement', 'resolution_mode', 'splitting_policy'];
    protected const TYPES = [
        'origin_policy' => \Flint\Model\LineItemFulfillmentOriginInput::class,
    ] + parent::TYPES;
}
