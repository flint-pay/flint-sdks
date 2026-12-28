<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read mixed $line_items The lines to check or return, each naming an order line item.
 * @property-read 'line_items'|string $selection_type How the selection picks units.
 */
class ReturnEligibilitySelectionLineItems extends \Flint\FlintObject
{
    protected const FIELDS = ['line_items', 'selection_type'];
}
