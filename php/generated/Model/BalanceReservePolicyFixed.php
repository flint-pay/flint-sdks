<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\BalanceReservePolicyFixedAmountMoney $amount_money The positive amount specified by the fixed reserve policy.
 * @property-read string $release_at The fixed policy's scheduled release instant in UTC.
 * @property-read 'fixed'|string $type How the reserve is funded.
 */
class BalanceReservePolicyFixed extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'release_at', 'type'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\BalanceReservePolicyFixedAmountMoney::class,
    ] + parent::TYPES;
}
