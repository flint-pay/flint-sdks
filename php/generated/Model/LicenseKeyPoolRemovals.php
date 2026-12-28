<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\LicenseKeyPoolKeyRemoval> $removals One outcome per selector, in request order.
 */
class LicenseKeyPoolRemovals extends \Flint\FlintObject
{
    protected const FIELDS = ['removals'];
    protected const TYPES = [
        'removals' => [\Flint\Model\LicenseKeyPoolKeyRemoval::class],
    ] + parent::TYPES;
}
