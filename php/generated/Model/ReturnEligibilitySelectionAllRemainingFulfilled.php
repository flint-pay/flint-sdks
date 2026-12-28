<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\ReturnEligibilityLineItemInput>|null $line_items The lines to check or return, each naming an order line item.
 * @property-read 'all_remaining_fulfilled'|string $selection_type How the selection picks units.
 */
class ReturnEligibilitySelectionAllRemainingFulfilled extends \Flint\FlintObject
{
    protected const FIELDS = ['line_items', 'selection_type'];
    protected const TYPES = [
        'line_items' => [\Flint\Model\ReturnEligibilityLineItemInput::class],
    ] + parent::TYPES;
}
