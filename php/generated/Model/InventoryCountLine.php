<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $captured_physical_version Physical version accepted with the latest saved observation. `null` until you save an observation for this line. `null` when counted_on_hand_quantity is absent. Applying the count requires the same physical version.
 * @property-read int|null $counted_damaged_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int|null $counted_on_hand_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int|null $counted_quality_control_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int|null $counted_quarantined_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int|null $damaged_variance The difference this line applied to the damaged quantity. Present once the count is applied. A draft or canceled count omits it.
 * @property-read int|null $expected_damaged_quantity The damaged quantity Flint holds for this item at this location right now. Present while the count is unapplied, on every line whether or not it has been counted. Applying the count sets the level to the counted quantities, and the apply is rejected if the level changed since the line was captured. An applied or canceled count omits it. Whole-number quantity; fractional quantities are not supported.
 * @property-read int|null $expected_on_hand_quantity The on-hand quantity Flint holds for this item at this location right now. Present while the count is unapplied, on every line whether or not it has been counted. Applying the count sets the level to the counted quantities, and the apply is rejected if the level changed since the line was captured. An applied or canceled count omits it. Whole-number quantity; fractional quantities are not supported.
 * @property-read int|null $expected_quality_control_quantity The quality-control quantity Flint holds for this item at this location right now. Present while the count is unapplied, on every line whether or not it has been counted. Applying the count sets the level to the counted quantities, and the apply is rejected if the level changed since the line was captured. An applied or canceled count omits it. Whole-number quantity; fractional quantities are not supported.
 * @property-read int|null $expected_quarantined_quantity The quarantined quantity Flint holds for this item at this location right now. Present while the count is unapplied, on every line whether or not it has been counted. Applying the count sets the level to the counted quantities, and the apply is rejected if the level changed since the line was captured. An applied or canceled count omits it. Whole-number quantity; fractional quantities are not supported.
 * @property-read string $inventory_count_line_id Unique identifier for this inventory count line, prefixed `invcln_`.
 * @property-read string $inventory_item_id ID of the inventory item counted.
 * @property-read string|null $inventory_movement_id Movement this line wrote when the count was applied. Absent on a draft or canceled count.
 * @property-read int|null $on_hand_variance The difference this line applied to the on-hand quantity. Present once the count is applied. A draft or canceled count omits it.
 * @property-read int|null $physical_version Live physical version of the level, read alongside expected quantities on draft lines. Evidence of current stock, not a fence captured at count creation. `null` when the count is applied or canceled.
 * @property-read int|null $quality_control_variance The difference this line applied to the quality-control quantity. Present once the count is applied. A draft or canceled count omits it.
 * @property-read int|null $quarantined_variance The difference this line applied to the quarantined quantity. Present once the count is applied. A draft or canceled count omits it.
 * @property-read int|null $source_observation_sequence Integer from 1 to 9007199254740991. Allowed only with source_system.type pos, wms, erp or other and a non-empty external_source_id. Sequence of this observation in your source system. Flint refuses a value that is not greater than the last accepted one for the same source, item, and Location.
 */
class InventoryCountLine extends \Flint\FlintObject
{
    protected const FIELDS = ['captured_physical_version', 'counted_damaged_quantity', 'counted_on_hand_quantity', 'counted_quality_control_quantity', 'counted_quarantined_quantity', 'damaged_variance', 'expected_damaged_quantity', 'expected_on_hand_quantity', 'expected_quality_control_quantity', 'expected_quarantined_quantity', 'inventory_count_line_id', 'inventory_item_id', 'inventory_movement_id', 'on_hand_variance', 'physical_version', 'quality_control_variance', 'quarantined_variance', 'source_observation_sequence'];
}
