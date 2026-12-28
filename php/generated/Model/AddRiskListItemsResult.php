<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\RiskListItemAddition> $additions One entry for each value you sent, in request order.
 */
class AddRiskListItemsResult extends \Flint\FlintObject
{
    protected const FIELDS = ['additions'];
    protected const TYPES = [
        'additions' => [\Flint\Model\RiskListItemAddition::class],
    ] + parent::TYPES;
}
