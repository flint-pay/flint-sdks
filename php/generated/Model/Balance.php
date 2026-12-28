<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read array<string, \Flint\Model\SignedMoney>|null $available_by_source_type Signed available amounts grouped by balance source type. Keys are an open set. US accounts use `card` and `bank_account`. A complete breakdown adds up to `available_money`. Funds set aside for a payout reduce `available_money` and the payout's source amount by the same amount. If a payout has no recorded source type, Flint uses `card`. If that source is absent from the breakdown, Flint deducts from the largest source amount, breaking ties by source name.
 * @property-read \Flint\Model\SignedMoney $available_money Signed amount available for payouts. Excludes `reserve_money` and `held_money`. Separate from `pending_money`.
 * @property-read string $balance_id Stable identifier of this currency's balance.
 * @property-read string $currency ISO 4217 currency code.
 * @property-read \Flint\Model\Money $held_money Funds set aside for payouts that haven't been debited from your balance yet. They aren't payable and aren't included in `available_money`.
 * @property-read string $merchant_id Merchant whose balance this is.
 * @property-read string $observed_at When Flint observed these amounts, as an RFC 3339 UTC instant at second precision. Stored balances retain their observation time; a fresh provider read uses the time of that read.
 * @property-read bool $payouts_enabled Whether payouts are ready for this balance currency, including an active default payout destination and account readiness. While it is false, payments can still succeed, and their funds wait in your balance.
 * @property-read array<string, \Flint\Model\SignedMoney>|null $pending_by_source_type Signed pending amounts grouped by balance source type. Keys are an open set; US accounts use card and bank_account. When supplied as a complete breakdown, entries sum to pending_money. These amounts are separate from available_by_source_type.
 * @property-read \Flint\Model\SignedMoney $pending_money Signed amount awaiting availability. Separate from available_money; pending_by_source_type breaks down this amount when source details are supplied.
 * @property-read \Flint\Model\BalanceReserve|null $reserve Current Flint-managed reserve terms and the funds held from the balance observation. Omitted when there is no active policy or remaining reserve funds.
 * @property-read \Flint\Model\Money $reserve_money Total amount held in reserve, including reserve.reserved_money when present. Separate from available_money and held_money.
 */
class Balance extends \Flint\FlintObject
{
    protected const FIELDS = ['available_by_source_type', 'available_money', 'balance_id', 'currency', 'held_money', 'merchant_id', 'observed_at', 'payouts_enabled', 'pending_by_source_type', 'pending_money', 'reserve', 'reserve_money'];
    protected const TYPES = [
        'available_by_source_type' => ['*' => \Flint\Model\SignedMoney::class],
        'available_money' => \Flint\Model\SignedMoney::class,
        'held_money' => \Flint\Model\Money::class,
        'pending_by_source_type' => ['*' => \Flint\Model\SignedMoney::class],
        'pending_money' => \Flint\Model\SignedMoney::class,
        'reserve' => \Flint\Model\BalanceReserve::class,
        'reserve_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
