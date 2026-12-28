<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $explanation Flint's explanation to the merchant for the reserve.
 * @property-read \Flint\Model\BalanceReservePolicyFixed|\Flint\Model\BalanceReservePolicyRolling|null $policy The active reserve terms. Omitted once the policy stops and remaining funds are awaiting release.
 * @property-read \Flint\Model\Money $reserved_money The portion of reserve_money held under this Flint-managed reserve.
 * @property-read list<\Flint\Model\BalanceReserveRelease> $scheduled_releases Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled.
 */
class BalanceReserve extends \Flint\FlintObject
{
    protected const FIELDS = ['explanation', 'policy', 'reserved_money', 'scheduled_releases'];
    protected const TYPES = [
        'policy' => ['type' => ['fixed' => \Flint\Model\BalanceReservePolicyFixed::class, 'rolling' => \Flint\Model\BalanceReservePolicyRolling::class]],
        'reserved_money' => \Flint\Model\Money::class,
        'scheduled_releases' => [\Flint\Model\BalanceReserveRelease::class],
    ] + parent::TYPES;
}
