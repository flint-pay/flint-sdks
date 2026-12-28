<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $automatic_enrollment_enabled Automatically enrolls an eligible customer on their first paid order.
 * @property-read string $created_at When the resource was created.
 * @property-read bool $earning_enabled Controls new order earning decisions. Existing earned points can still be taken back after refunds.
 * @property-read list<\Flint\Model\LoyaltyEnrollmentEarningRule|\Flint\Model\LoyaltyItemEarningRule|\Flint\Model\LoyaltyOrderEarningRule|\Flint\Model\LoyaltySpendEarningRule> $earning_rules Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect.
 * @property-read string $loyalty_program_id The program's Flint ID.
 * @property-read array<string, string> $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read string $name Name of the program shown to buyers.
 * @property-read \Flint\Model\LoyaltyPointsName $points_name The singular and plural names of the program's points.
 * @property-read bool $redemption_enabled Allows new reward applications while the program is active.
 * @property-read 'active'|'inactive'|'archived'|string $status Whether the program is active, paused, or archived.
 * @property-read string $updated_at When the resource last changed.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 */
class LoyaltyProgram extends \Flint\FlintObject
{
    protected const FIELDS = ['automatic_enrollment_enabled', 'created_at', 'earning_enabled', 'earning_rules', 'loyalty_program_id', 'metadata', 'name', 'points_name', 'redemption_enabled', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'earning_rules' => [['type' => ['enrollment' => \Flint\Model\LoyaltyEnrollmentEarningRule::class, 'item' => \Flint\Model\LoyaltyItemEarningRule::class, 'order' => \Flint\Model\LoyaltyOrderEarningRule::class, 'spend' => \Flint\Model\LoyaltySpendEarningRule::class]]],
        'metadata' => ['*' => null],
        'points_name' => \Flint\Model\LoyaltyPointsName::class,
    ] + parent::TYPES;
}
