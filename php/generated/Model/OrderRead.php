<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\OrderReadSettlementAmounts|null $settlement_amounts
 */
class OrderRead extends \Flint\Model\Order
{
    protected const FIELDS = ['settlement_amounts'];
    protected const TYPES = [
        'settlement_amounts' => \Flint\Model\OrderReadSettlementAmounts::class,
    ] + parent::TYPES;
}
