<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $active_count Number of codes a buyer can redeem now: active, not expired, and under their max_uses. When it is 0, a code-gated promotion is unavailable with unavailable_reason no_active_codes.
 * @property-read string|null $newest_active_code Most recently created redeemable code. Omitted when active_count is zero.
 * @property-read int $total_count Number of codes on the promotion, excluding archived codes.
 */
class PromotionCodesSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['active_count', 'newest_active_code', 'total_count'];
}
