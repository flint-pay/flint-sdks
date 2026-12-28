<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $first_cycle First charged cycle eligible for this promotion.
 * @property-read string $name Name the promotion shows buyers: its display name, or its name when it has no display name. Frozen when the promotion was attached.
 * @property-read string|null $promotion_code_id ID of the promotion code used to attach the promotion. Null when no promotion code was used.
 * @property-read string $promotion_id ID of the promotion attached to the subscription.
 * @property-read \Flint\Model\PromotionRecurrenceForever|\Flint\Model\PromotionRecurrenceOnce|\Flint\Model\PromotionRecurrenceRepeating $recurrence How often the promotion's discount repeats, frozen when the promotion was attached.
 * @property-read int|null $remaining_cycles Discounted paid cycles remaining, capped by any replacement handoff. Null when the promotion lasts forever and no replacement limits it. With incomplete historical records, remaining cycles may be lower than the unused allowance. If no reliable bound is available, the allowance is treated as used up.
 */
class SubscriptionPromotion extends \Flint\FlintObject
{
    protected const FIELDS = ['first_cycle', 'name', 'promotion_code_id', 'promotion_id', 'recurrence', 'remaining_cycles'];
    protected const TYPES = [
        'recurrence' => ['type' => ['forever' => \Flint\Model\PromotionRecurrenceForever::class, 'once' => \Flint\Model\PromotionRecurrenceOnce::class, 'repeating' => \Flint\Model\PromotionRecurrenceRepeating::class]],
    ] + parent::TYPES;
}
