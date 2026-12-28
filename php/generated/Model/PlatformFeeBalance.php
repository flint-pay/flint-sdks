<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $available_money Fees Flint holds as available funds, net of the reserve. It can be negative after a refund when the fee was paid out or its reserve was spent covering losses. Your next fees repay it. available_money plus pending_money equals the sum of amount_money over the app's balance transactions in this currency.
 * @property-read string $currency ISO 4217 currency code of every amount on the balance.
 * @property-read string|null $next_payout_at The next scheduled payout run. Absent until scheduled.
 * @property-read string $partner_app_id The partner app the balance belongs to.
 * @property-read 'platform_paused'|'merchant_payouts_unavailable'|string|null $payouts_disabled_reason Why payouts wait. Present only when payouts_enabled is false. Can gain values.
 * @property-read bool $payouts_enabled Whether your platform and merchant account can receive payouts. Flint deferring a run for cash safety doesn't disable payouts.
 * @property-read \Flint\Model\Money $pending_money Fees Flint hasn't received as available funds yet, net of their reserve holds.
 * @property-read string $platform_fee_balance_id Unique identifier for the balance.
 * @property-read \Flint\Model\Money $reserve_money What Flint holds in your reserve now: reserve holds minus releases.
 * @property-read string $updated_at When the balance last changed.
 */
class PlatformFeeBalance extends \Flint\FlintObject
{
    protected const FIELDS = ['available_money', 'currency', 'next_payout_at', 'partner_app_id', 'payouts_disabled_reason', 'payouts_enabled', 'pending_money', 'platform_fee_balance_id', 'reserve_money', 'updated_at'];
    protected const TYPES = [
        'available_money' => \Flint\Model\Money::class,
        'pending_money' => \Flint\Model\Money::class,
        'reserve_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
