<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool|null $enabled Whether buyers may pause. When false, a buyer's pause returns 409 ACTION_NOT_ALLOWED with reason not_offered.
 * @property-read int|null $max_cycles The longest pause a buyer may choose, in billing periods. When set, a buyer's pause must send pause_duration_cycles from 1 to this value. Omit it for no limit, which also lets a buyer pause until they resume.
 */
class BuyerPauseCapability extends \Flint\FlintObject
{
    protected const FIELDS = ['enabled', 'max_cycles'];
}
