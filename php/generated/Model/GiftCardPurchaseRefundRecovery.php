<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read 'original'|'replacement'|string $destination Where the restored value went.
 * @property-read list<\Flint\Model\GiftCardPurchaseRefundRecoveryDestination> $destinations The cards and loads that received the restored value.
 */
class GiftCardPurchaseRefundRecovery extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'destination', 'destinations'];
    protected const TYPES = [
        'destinations' => [\Flint\Model\GiftCardPurchaseRefundRecoveryDestination::class],
    ] + parent::TYPES;
}
