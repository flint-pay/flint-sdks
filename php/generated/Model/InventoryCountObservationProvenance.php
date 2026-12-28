<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $external_actor_id Your identifier for the actor who recorded the event. Don't put secrets in this field.
 * @property-read string|null $occurred_at When the event occurred, at most 5 minutes in the future. Required when source_system.type is pos, wms, erp, or other.
 * @property-read \Flint\Model\InventorySourceSystem|null $source_system System the change came from, such as a point-of-sale or warehouse system. `null` when the request named no source system.
 */
class InventoryCountObservationProvenance extends \Flint\FlintObject
{
    protected const FIELDS = ['external_actor_id', 'occurred_at', 'source_system'];
    protected const TYPES = [
        'source_system' => \Flint\Model\InventorySourceSystem::class,
    ] + parent::TYPES;
}
