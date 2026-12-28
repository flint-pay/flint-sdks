<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The part of the tip this gift card redemption paid.
 * @property-read string $value_settlement_id ID of the value settlement Flint recorded for the gift card redemption that paid this part of the tip.
 */
class TipValueSettlementAllocation extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'value_settlement_id'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
