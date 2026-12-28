<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $max_pause_duration_cycles When present, pause_duration_cycles is required and must be between 1 and this value. When absent, omit pause_duration_cycles to pause until the buyer resumes.
 */
class BuyerPauseActionOptions extends \Flint\FlintObject
{
    protected const FIELDS = ['max_pause_duration_cycles'];
}
