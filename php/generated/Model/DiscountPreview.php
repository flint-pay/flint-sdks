<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\PromotionCandidate> $applied Promotions that apply to the order now.
 * @property-read list<\Flint\Model\PromotionCandidate> $available Promotions the order is eligible for that aren't applied.
 * @property-read list<\Flint\Model\PromotionCandidate> $skipped Promotions Flint evaluated and didn't apply.
 */
class DiscountPreview extends \Flint\FlintObject
{
    protected const FIELDS = ['applied', 'available', 'skipped'];
    protected const TYPES = [
        'applied' => [\Flint\Model\PromotionCandidate::class],
        'available' => [\Flint\Model\PromotionCandidate::class],
        'skipped' => [\Flint\Model\PromotionCandidate::class],
    ] + parent::TYPES;
}
