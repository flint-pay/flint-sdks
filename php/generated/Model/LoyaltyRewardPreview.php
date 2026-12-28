<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $available_points Points the customer can spend now.
 * @property-read int $estimated_points Points this customer would earn from the order if paid now, excluding any enrollment bonus.
 * @property-read string|null $loyalty_account_id The customer's loyalty account. Null when the customer has no account.
 * @property-read \Flint\Model\LoyaltyPointsName|null $points_name The program's singular and plural points names. Null when there is no current program.
 * @property-read list<\Flint\Model\LoyaltyRewardPreviewEntry> $rewards Active rewards evaluated against the order.
 */
class LoyaltyRewardPreview extends \Flint\FlintObject
{
    protected const FIELDS = ['available_points', 'estimated_points', 'loyalty_account_id', 'points_name', 'rewards'];
    protected const TYPES = [
        'points_name' => \Flint\Model\LoyaltyPointsName::class,
        'rewards' => [\Flint\Model\LoyaltyRewardPreviewEntry::class],
    ] + parent::TYPES;
}
