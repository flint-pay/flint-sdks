<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\RiskAttribute> $attributes The attributes a risk rule can test.
 */
class RiskAttributeRegistry extends \Flint\FlintObject
{
    protected const FIELDS = ['attributes'];
    protected const TYPES = [
        'attributes' => [\Flint\Model\RiskAttribute::class],
    ] + parent::TYPES;
}
