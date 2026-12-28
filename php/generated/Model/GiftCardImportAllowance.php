<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The amount approved, in USD.
 * @property-read string $approved_by_user_id The Dashboard user who approved the allowance.
 * @property-read string|null $canceled_at When the allowance was canceled or replaced. Present when status is canceled.
 * @property-read string|null $canceled_by_user_id The Dashboard user who canceled the allowance or approved its replacement. Present when status is canceled.
 * @property-read string $created_at When the allowance was approved and became available.
 * @property-read string $expires_at The exclusive end of the approved window.
 * @property-read string $gift_card_import_allowance_id The unique ID of this approval.
 * @property-read string|null $import_id The waiting import this allowance was approved for, when present.
 * @property-read \Flint\Model\Money $remaining_money The unused amount in USD while active. Zero after the allowance ends.
 * @property-read 'active'|'used_up'|'expired'|'canceled'|string $status The current status. The allowance reads as expired once its window ends.
 * @property-read \Flint\Model\Money $used_money The value already drawn from this allowance, in USD.
 * @property-read string|null $used_up_at When the allowance was fully drawn. Present when status is used_up.
 */
class GiftCardImportAllowance extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'approved_by_user_id', 'canceled_at', 'canceled_by_user_id', 'created_at', 'expires_at', 'gift_card_import_allowance_id', 'import_id', 'remaining_money', 'status', 'used_money', 'used_up_at'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'remaining_money' => \Flint\Model\Money::class,
        'used_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
