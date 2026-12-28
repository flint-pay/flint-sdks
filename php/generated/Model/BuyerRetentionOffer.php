<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'none'|'pause_instead'|string|null $kind none: no offer. pause_instead: offer to pause for pause_cycles billing periods instead of canceling. pause_instead needs pausing turned on.
 * @property-read int|null $pause_cycles Billing periods the offered pause lasts. Required when kind is pause_instead, and at most pause.max_cycles when that is set. Not allowed with kind none.
 */
class BuyerRetentionOffer extends \Flint\FlintObject
{
    protected const FIELDS = ['kind', 'pause_cycles'];
}
