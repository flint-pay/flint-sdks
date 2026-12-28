<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'merchant'|'buyer'|string $payer Who pays for shipping the goods back. This states your policy and charges nothing.
 */
class ReturnShippingPolicy extends \Flint\FlintObject
{
    protected const FIELDS = ['payer'];
}
