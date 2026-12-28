<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Amount moved between your bank and Flint. Always positive.
 * @property-read string|null $arrival_date Expected settlement date of the transfer, in YYYY-MM-DD format using the UTC date of the expected arrival.
 * @property-read 'card'|'bank_account'|string $balance_source_type Balance source this payout draws from. Flint chooses the source when balance_source_type is omitted at create. Clients must accept source types added in future releases.
 * @property-read string|null $created_at RFC3339 timestamp.
 * @property-read string $currency ISO 4217 currency code.
 * @property-read 'outbound'|'inbound'|string $direction Direction of the money movement.
 * @property-read 'standard'|'instant'|'other'|string $method Payouts Flint sends, by API, Dashboard or schedule, are always `standard`. `instant` appears only on a payout Flint recorded from the processor that was sent outside Flint. `other` is a method Flint doesn't map.
 * @property-read string|null $payout_destination_id Bank account or debit card used for the payout. Absent when Flint can't match your processor's destination to a payout destination.
 * @property-read string $payout_id Unique identifier for this payout, prefixed `po_`.
 * @property-read 'none'|'reversed'|string $reversal_status Whether Flint has pulled a paid payout back from your bank: none until the reversal completes, then reversed. A payout_reversal balance transaction returns the money, and status stays succeeded.
 * @property-read 'pending'|'in_transit'|'succeeded'|'failed'|'canceled'|string $status Where the payout is: pending until it is sent, in_transit on its way to your bank, then succeeded or failed. A succeeded payout can still become failed if the bank returns the deposit, and canceled means a manual payout was canceled while pending.
 * @property-read list<'cancel'|string> $supported_actions Lifecycle actions Flint accepts now.
 * @property-read string|null $updated_at RFC3339 timestamp.
 */
class ExpandedPayoutSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'arrival_date', 'balance_source_type', 'created_at', 'currency', 'direction', 'method', 'payout_destination_id', 'payout_id', 'reversal_status', 'status', 'supported_actions', 'updated_at'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
