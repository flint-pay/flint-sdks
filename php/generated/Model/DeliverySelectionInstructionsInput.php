<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $delivery_window_id ID from the option's offered_windows. Required when window_selection is offered; omit it otherwise.
 * @property-read string|null $instructions Buyer instructions for the selected option, without leading or trailing whitespace or Unicode bidirectional embedding, override, or isolate characters. Send this field only when buyer_instructions.enabled is true. Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 */
class DeliverySelectionInstructionsInput extends \Flint\FlintObject
{
    protected const FIELDS = ['delivery_window_id', 'instructions'];
}
