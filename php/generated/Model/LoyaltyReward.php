<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at When the resource was created.
 * @property-read string|null $description Description shown to buyers. Null when no description is set.
 * @property-read \Flint\Model\LoyaltyRewardDiscount $discount The deal. An order keeps a copy when it applies this reward.
 * @property-read string $loyalty_program_id The program's Flint ID.
 * @property-read string $loyalty_reward_id The reward's Flint ID.
 * @property-read array<string, string> $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read string $name Name shown in the catalog and on an order's discount line.
 * @property-read int $points_cost Number of points required for this reward.
 * @property-read 'active'|'inactive'|'archived'|string $status Whether the reward is active, paused, or archived.
 * @property-read 'discount'|string $type The reward's kind. Set on create.
 * @property-read string $updated_at When the resource last changed.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 */
class LoyaltyReward extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'description', 'discount', 'loyalty_program_id', 'loyalty_reward_id', 'metadata', 'name', 'points_cost', 'status', 'type', 'updated_at', 'version'];
    protected const TYPES = [
        'discount' => \Flint\Model\LoyaltyRewardDiscount::class,
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}
