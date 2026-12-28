<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Amount moved between your bank and Flint. Always positive.
 * @property-read string|null $arrival_date Expected settlement date of the transfer, in YYYY-MM-DD format using the UTC date of the expected arrival.
 * @property-read 'card'|'bank_account'|string $balance_source_type Balance source this payout draws from. Flint chooses the source when balance_source_type is omitted at create. Clients must accept source types added in future releases.
 * @property-read string $created_at When the payout was created.
 * @property-read \Flint\Model\ResourceReference|null $created_by The user, API key, partner app, or other credential that created this payout through Flint. Absent for scheduled and platform-initiated payouts, payouts created outside Flint, and payouts created before Flint recorded creators.
 * @property-read string $currency ISO 4217 currency code.
 * @property-read string|null $description Description sent when the payout was created. Absent when there is none.
 * @property-read 'outbound'|'inbound'|string $direction Direction of the money movement. Outbound payouts deposit funds in your bank; inbound payouts withdraw funds to cover a negative Flint balance.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read 'account_closed'|'account_frozen'|'bank_account_restricted'|'bank_ownership_changed'|'could_not_process'|'debit_not_authorized'|'declined'|'insufficient_funds'|'invalid_account_number'|'incorrect_account_holder_name'|'incorrect_account_holder_address'|'incorrect_account_holder_tax_id'|'invalid_currency'|'no_account'|'unsupported_card'|'payout_failed'|string|null $failure_code Flint-normalized payout failure code. Unknown provider values are returned as payout_failed.
 * @property-read string|null $failure_message Flint-authored payout failure message. This is stable explanatory text, not a raw provider message.
 * @property-read 'estimated'|'final'|'not_applicable'|string $fee_amount_status Whether the payout fee is estimated or final. not_applicable means no applicable fee status is known, including unmapped fee states.
 * @property-read \Flint\Model\Money|null $fee_money Fee for this payout, never negative. Payouts carry no fee, so this is 0 once your processor records the payout. `null` when your processor hasn't recorded the payout yet.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource.
 * @property-read 'manual'|'scheduled'|'platform'|'other'|string $initiated_by What started the payout. Flint-sent outbound payouts and all inbound payouts are platform initiated. Outbound payouts started outside Flint are scheduled if sent automatically and manual otherwise. Only scheduled outbound payouts list their balance transactions through GET /v1/balance-transactions?payout_id=. Other payouts return 409 with reason not_itemized. Unmapped sources are returned as other.
 * @property-read string $merchant_id Merchant whose balance the payout changes.
 * @property-read array<string, string>|null $metadata Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 * @property-read 'standard'|'instant'|'other'|string $method Payouts Flint sends, by API, Dashboard or schedule, are always `standard`. `instant` appears only on a payout Flint recorded from the processor that was sent outside Flint. `other` is a method Flint doesn't map.
 * @property-read \Flint\Model\SignedMoney|null $net_money Signed effect of this payout on your Flint balance. Negative for outbound payouts and positive for inbound payouts. `null` when your processor hasn't recorded the payout yet.
 * @property-read \Flint\Model\ExpandedPayoutSummary|null $original_payout The payout this one reverses, inlined when you request expand=original_payout. null when expanded and original_payout_id is absent. Present only when `expand` includes `original_payout`; `null` when expanded and there is no related payout.
 * @property-read string|null $original_payout_id On a payout that reverses another payout, the payout it reverses. Present only when Flint has the matching original payout. A payout has at most one of original_payout_id and reversed_by_payout_id.
 * @property-read \Flint\Model\ExpandedPayoutDestinationSummary|null $payout_destination The payout destination, inlined when you request expand=payout_destination. null when expanded and payout_destination_id is absent. Present only when `expand` includes `payout_destination`; `null` when expanded and there is no related payout destination.
 * @property-read string|null $payout_destination_id Bank account or debit card used for the payout. Absent when Flint can't match your processor's destination to a payout destination.
 * @property-read string $payout_id Stable identifier of the payout.
 * @property-read 'none'|'reversed'|string $reversal_status Whether Flint has pulled a paid payout back from your bank: none until the reversal completes, then reversed. A payout_reversal balance transaction returns the money, and status stays succeeded.
 * @property-read \Flint\Model\ExpandedPayoutSummary|null $reversed_by_payout The payout reversing this one, inlined when you request expand=reversed_by_payout. null when expanded and reversed_by_payout_id is absent. Present only when `expand` includes `reversed_by_payout`; `null` when expanded and there is no related payout.
 * @property-read string|null $reversed_by_payout_id The separate payout reversing this one, when Flint has the matching payout. Its presence does not mean the reversal has completed; read reversal_status. A payout has at most one of original_payout_id and reversed_by_payout_id.
 * @property-read string|null $statement_descriptor Text shown on your bank statement for the transfer, when one was set.
 * @property-read 'pending'|'in_transit'|'succeeded'|'failed'|'canceled'|string $status Where the payout is: pending until it is sent, in_transit moving between Flint and your bank, then succeeded or failed. A succeeded payout can still become failed if the bank returns the transfer, and canceled means a manual payout was canceled while pending.
 * @property-read list<'cancel'|string> $supported_actions Lifecycle actions Flint accepts now. Only pending manual outbound payouts can offer cancel.
 * @property-read \Flint\Model\PayoutTraceID|null $trace_id The bank's trace number for the transfer, which your bank can use to locate it. Its status says whether the number is pending, available, or unsupported, and value holds the number when Flint has it. Absent when Flint has no trace information.
 * @property-read string $updated_at When the payout last changed.
 */
class Payout extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'arrival_date', 'balance_source_type', 'created_at', 'created_by', 'currency', 'description', 'direction', 'external_reference_id', 'failure_code', 'failure_message', 'fee_amount_status', 'fee_money', 'idempotency_key', 'initiated_by', 'merchant_id', 'metadata', 'method', 'net_money', 'original_payout', 'original_payout_id', 'payout_destination', 'payout_destination_id', 'payout_id', 'reversal_status', 'reversed_by_payout', 'reversed_by_payout_id', 'statement_descriptor', 'status', 'supported_actions', 'trace_id', 'updated_at'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'created_by' => \Flint\Model\ResourceReference::class,
        'fee_money' => \Flint\Model\Money::class,
        'metadata' => ['*' => null],
        'net_money' => \Flint\Model\SignedMoney::class,
        'original_payout' => \Flint\Model\ExpandedPayoutSummary::class,
        'payout_destination' => \Flint\Model\ExpandedPayoutDestinationSummary::class,
        'reversed_by_payout' => \Flint\Model\ExpandedPayoutSummary::class,
        'trace_id' => \Flint\Model\PayoutTraceID::class,
    ] + parent::TYPES;
}
