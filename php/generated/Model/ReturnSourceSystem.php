<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $external_source_id Your source system's identifier. Required when source_system_type is pos, wms, erp, or other; not allowed when source_system_type is manual. Don't put secrets in this field.
 * @property-read 'manual'|'pos'|'wms'|'erp'|'other'|'flint'|string $source_system_type Source of the event: manual for a manual entry, pos for a point of sale, wms for a warehouse management system, erp for an enterprise resource planning system, or other for another external system. Flint-authored events use flint in responses.
 */
class ReturnSourceSystem extends \Flint\FlintObject
{
    protected const FIELDS = ['external_source_id', 'source_system_type'];
}
