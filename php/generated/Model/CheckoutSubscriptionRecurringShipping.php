<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $delivery_method_name Name of the delivery method the buyer chose, as the buyer sees it.
 * @property-read 'fixed'|'quoted'|string $price_type Whether the delivery method charges a flat price or a price worked out for each delivery.
 * @property-read \Flint\Model\Money|null $shipping_money Shipping charge for one delivery with this delivery method. For a `quoted` method it is the amount worked out now, and later deliveries can charge a different amount.
 */
class CheckoutSubscriptionRecurringShipping extends \Flint\FlintObject
{
    protected const FIELDS = ['delivery_method_name', 'price_type', 'shipping_money'];
    protected const TYPES = [
        'shipping_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
