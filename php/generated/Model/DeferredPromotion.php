<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $customer_facing_name Name the buyer sees for the promotion, fixed when it was accepted at signup.
 * @property-read string $deferred_promotion_id ID of this order's deferred promotion. Starts with dp_. Send it in deferred_promotion_ids to POST /v1/orders/{order_id}/discounts/remove to remove the promotion before payment.
 * @property-read string|null $promotion_code Promotion code accepted at signup. Null when the promotion was applied by ID.
 * @property-read string $promotion_id ID of the promotion accepted for the subscription.
 */
class DeferredPromotion extends \Flint\FlintObject
{
    protected const FIELDS = ['customer_facing_name', 'deferred_promotion_id', 'promotion_code', 'promotion_id'];
}
