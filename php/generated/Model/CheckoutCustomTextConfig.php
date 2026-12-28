<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $order_summary_message Message shown near the order summary in checkout.
 * @property-read string|null $shipping_address_label Label shown for the shipping address in checkout.
 */
class CheckoutCustomTextConfig extends \Flint\FlintObject
{
    protected const FIELDS = ['order_summary_message', 'shipping_address_label'];
}
