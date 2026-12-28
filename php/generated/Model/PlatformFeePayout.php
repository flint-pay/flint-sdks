<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The amount transferred to your merchant balance.
 * @property-read string|null $balance_transaction_id The credit on your merchant ledger. Flint checks daily for the credit, so this field can be absent even after the payout succeeds. Linking the credit sends no payout event and doesn't advance version.
 * @property-read string $created_at When Flint prepared the payout.
 * @property-read 'merchant_cannot_receive'|'payout_failed'|string|null $failure_reason Why the payout failed. Present only when status is failed. Can gain values; treat unknown values as payout_failed.
 * @property-read string $partner_app_id The partner app whose fee balance funded the payout.
 * @property-read string $platform_fee_payout_id Unique identifier for the platform fee payout.
 * @property-read 'pending'|'succeeded'|'failed'|string $status Where the payout stands. succeeded and failed are final.
 * @property-read string|null $succeeded_at When the transfer succeeded. Present only when status is succeeded.
 * @property-read string $updated_at When the payout's owned state last changed. Retry bookkeeping and observing the credit don't change it.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 */
class PlatformFeePayout extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'balance_transaction_id', 'created_at', 'failure_reason', 'partner_app_id', 'platform_fee_payout_id', 'status', 'succeeded_at', 'updated_at', 'version'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
