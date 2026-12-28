<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $release_at Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held.
 * @property-read \Flint\Model\BalanceReserveReleaseScheduledAmountMoney $scheduled_amount_money Amount scheduled for release at this instant.
 */
class BalanceReserveRelease extends \Flint\FlintObject
{
    protected const FIELDS = ['release_at', 'scheduled_amount_money'];
    protected const TYPES = [
        'scheduled_amount_money' => \Flint\Model\BalanceReserveReleaseScheduledAmountMoney::class,
    ] + parent::TYPES;
}
