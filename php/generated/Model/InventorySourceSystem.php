<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $external_source_id Your source system's identifier. Required when type is pos, wms, erp, or other; not allowed when type is manual. Don't put secrets in this field.
 * @property-read 'manual'|'pos'|'wms'|'erp'|'flint'|'other'|string $type Source of the event: manual for a manual entry, pos for a point of sale, wms for a warehouse management system, erp for an enterprise resource planning system, or other for another external system. Flint-authored events use flint in responses.
 */
class InventorySourceSystem extends \Flint\FlintObject
{
    protected const FIELDS = ['external_source_id', 'type'];
}
