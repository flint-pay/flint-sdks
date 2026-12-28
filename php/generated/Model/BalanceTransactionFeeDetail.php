<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money This source's share of the payment's original fee_money, in the same currency.
 * @property-read string|null $platform_fee_id The platform fee charged on this payment. Present for platform_fee. The platform fee's partner_app_id names the partner app that charged it.
 * @property-read 'flint'|'platform_fee'|'processor_fee'|string $type Who charged this fee.
 */
class BalanceTransactionFeeDetail extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'platform_fee_id', 'type'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
