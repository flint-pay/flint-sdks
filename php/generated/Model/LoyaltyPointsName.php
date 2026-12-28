<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $plural What multiple points are called.
 * @property-read string $singular What one point is called.
 */
class LoyaltyPointsName extends \Flint\FlintObject
{
    protected const FIELDS = ['plural', 'singular'];

    /** @return array{plural: string, singular: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
