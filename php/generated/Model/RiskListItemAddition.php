<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'created'|'existing'|string $outcome Whether the value was added or was already on the list.
 * @property-read \Flint\Model\RiskListItem $risk_list_item The list item holding the value.
 */
class RiskListItemAddition extends \Flint\FlintObject
{
    protected const FIELDS = ['outcome', 'risk_list_item'];
    protected const TYPES = [
        'risk_list_item' => \Flint\Model\RiskListItem::class,
    ] + parent::TYPES;
}
