<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The fee the partner app requested.
 * @property-read string $partner_app_id The partner app that requested the fee.
 */
class CheckoutSessionPlatformFee extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'partner_app_id'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
