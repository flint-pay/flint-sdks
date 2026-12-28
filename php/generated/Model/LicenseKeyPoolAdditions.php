<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\LicenseKeyPoolKeyAddition> $additions One outcome per submitted key, in request order.
 */
class LicenseKeyPoolAdditions extends \Flint\FlintObject
{
    protected const FIELDS = ['additions'];
    protected const TYPES = [
        'additions' => [\Flint\Model\LicenseKeyPoolKeyAddition::class],
    ] + parent::TYPES;
}
