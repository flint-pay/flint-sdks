<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The fee Flint will charge until the payment succeeds, then the fee charged. Flint lowers it at confirm and capture when the merchant's approved cap or Flint's own fees leave less, and it is 0 when Flint canceled the fee before collection.
 * @property-read string $partner_app_id The partner app that charges the fee.
 * @property-read string $platform_fee_id The platform fee record, which the partner app's owner reads.
 * @property-read \Flint\Model\Money $refunded_money The fee debited from the platform for returns so far, including refunds the partner app created with `refund_platform_fee: true` and returns of the whole application fee. Matches the platform ledger, including returns awaiting completion; reversals reduce the total. 0 when nothing has been debited. See [Platform fees](/docs/guides/platform-fees).
 */
class PaymentIntentPlatformFee extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'partner_app_id', 'platform_fee_id', 'refunded_money'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'refunded_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
