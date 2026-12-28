<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read \Flint\Model\ResourceReference|null $created_by The credential that created this list item. Null when Flint created it. The reference may name an API key in the other mode.
 * @property-read string $risk_list_id ID of the risk list this value is on.
 * @property-read string $risk_list_item_id Unique identifier for this risk list item, prefixed `rli_`.
 * @property-read string $value The value as stored after item_type normalization, which is what payments are matched against.
 */
class RiskListItem extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'created_by', 'risk_list_id', 'risk_list_item_id', 'value'];
    protected const TYPES = [
        'created_by' => \Flint\Model\ResourceReference::class,
    ] + parent::TYPES;
}
