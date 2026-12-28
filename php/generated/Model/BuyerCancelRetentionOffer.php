<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'pause_instead'|string $kind The alternative offered. Ignore kinds you do not recognize.
 * @property-read int $pause_duration_cycles Send this pause_duration_cycles to accept the offer.
 */
class BuyerCancelRetentionOffer extends \Flint\FlintObject
{
    protected const FIELDS = ['kind', 'pause_duration_cycles'];
}
