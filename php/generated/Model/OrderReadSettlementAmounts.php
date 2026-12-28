<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money|null $net_dispute_lost_money Principal lost to disputes and bank returns on counted order payments, less confirmed reinstatements. An unverified case contributes its full counted loss. Available on buyer order reads with a recorded loss. Use dispute_lost_money when this field is absent.
 */
class OrderReadSettlementAmounts extends \Flint\Model\OrderSettlementAmounts
{
    protected const FIELDS = ['net_dispute_lost_money'];
    protected const TYPES = [
        'net_dispute_lost_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
