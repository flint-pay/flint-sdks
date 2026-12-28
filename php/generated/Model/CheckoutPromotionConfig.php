<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool|null $automatic_enabled Whether automatic promotions apply to this checkout. Send false to stop them here. True can't turn them back on when your promotion settings have them off.
 * @property-read bool|null $codes_enabled Object-level override for whether this checkout's buyer can apply promotion codes, hosted or headless. Omit to inherit the payment link and checkout.promotion_codes_enabled. When all are unset, hosted checkout offers code entry only while an active code promotion exists in this environment; read can_apply_promotion_code on the session. True allows codes when the merchant's promotion settings allow them; false blocks them for this checkout. `null` when this checkout inherits checkout.promotion_codes_enabled.
 */
class CheckoutPromotionConfig extends \Flint\FlintObject
{
    protected const FIELDS = ['automatic_enabled', 'codes_enabled'];
}
