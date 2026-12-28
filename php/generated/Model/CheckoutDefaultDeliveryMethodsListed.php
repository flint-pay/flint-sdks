<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<string> $delivery_method_ids Required in listed mode. Each delivery method and its dependencies must be active when added.
 * @property-read 'listed'|string $mode
 */
class CheckoutDefaultDeliveryMethodsListed extends \Flint\FlintObject
{
    protected const FIELDS = ['delivery_method_ids', 'mode'];
}
