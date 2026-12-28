<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool|null $automatic_enabled Whether automatic promotions apply to this merchant's orders, checkout sessions and payment links. Omitted means true. Explicit false stops them everywhere, and a checkout session or payment link can't turn them back on.
 * @property-read bool|null $codes_enabled Merchant promotion code redemption policy. Explicit false rejects promotion-code application even when a checkout or payment link asks to show code entry.
 * @property-read int|null $max_promotions_per_order Maximum promotion discounts on an order, from 1 to 10, default 2. Manual discounts do not count. See Promotion for the evaluation order.
 */
class PromotionSettings extends \Flint\FlintObject
{
    protected const FIELDS = ['automatic_enabled', 'codes_enabled', 'max_promotions_per_order'];
}
