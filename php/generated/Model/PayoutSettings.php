<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\PayoutSettingsAutomaticIntervalChange|null $automatic_interval_change Present while Flint will change your payout schedule on its own. New live accounts start on weekly payouts every Monday. Once live payments captured in USD reach volume_threshold_money within volume_window_days, Flint switches the schedule to interval. Changing interval, weekly_payout_days, or monthly_payout_days yourself keeps your schedule and removes this field. Other changes don't. Absent when Flint won't change your schedule. Webhooks omit this field. Read it with GET /v1/payout-settings.
 * @property-read list<\Flint\Model\MoneyMovementBlockedReason> $blocked_reasons Why payouts can't run. Empty when nothing blocks them.
 * @property-read string|null $created_at When Flint stored the payout settings record, as an RFC 3339 UTC instant at second precision. Null when no stored settings record exists.
 * @property-read array<string, string> $default_payout_destinations Default payout destination for each currency, as a map from currency code to payout_destination_id. Empty when no defaults are configured. Change a currency's default with `default_payout_destinations` on PATCH /v1/payout-settings, or in the payouts embedded component.
 * @property-read int $delay_days Normal settlement delay in days before a payment's funds become available to pay out. A new account's first payments can stay pending longer; each balance transaction's available_at is when its funds become available.
 * @property-read int|null $delay_days_override Settlement delay in days you set in place of the account's default, 0 through 31. It doesn't guarantee the pending time of every payment; see available_at on each balance transaction. Absent when none is set.
 * @property-read 'manual'|'daily'|'weekly'|'monthly'|'other'|string $interval Payout schedule interval. Unmapped intervals are returned as other.
 * @property-read string $merchant_id Merchant these settings belong to.
 * @property-read array<string, \Flint\Model\Money>|null $minimum_balance_currency_options Amount kept in your balance instead of paid out, keyed by currency code. Absent when no minimum is set.
 * @property-read list<int> $monthly_payout_days Days of the month, 1 through 31, on which monthly payouts are sent.
 * @property-read list<\Flint\Model\NextAction> $next_actions Steps that would let payouts run, when Flint has one to suggest. Empty otherwise.
 * @property-read string $payout_settings_id Stable identifier of your payout settings.
 * @property-read string|null $statement_descriptor Text shown on your bank statement for payouts. Absent when none is set.
 * @property-read 'enabled'|'disabled'|'blocked'|'pending'|string $status Whether payouts can run: enabled, disabled, blocked, or pending. When it isn't enabled, blocked_reasons says why and next_actions lists any steps Flint can suggest.
 * @property-read string|null $updated_at When the stored payout settings record was last updated, as an RFC 3339 UTC instant at second precision. Without a stored record, this is your processor's update time. `null` when there is no stored record and your processor supplied no update time.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 * @property-read list<'monday'|'tuesday'|'wednesday'|'thursday'|'friday'|'saturday'|'sunday'|string> $weekly_payout_days Days of the week weekly payouts are sent. Accounts set up outside Flint can report saturday or sunday; when you change the schedule, Flint accepts monday through friday.
 */
class PayoutSettings extends \Flint\FlintObject
{
    protected const FIELDS = ['automatic_interval_change', 'blocked_reasons', 'created_at', 'default_payout_destinations', 'delay_days', 'delay_days_override', 'interval', 'merchant_id', 'minimum_balance_currency_options', 'monthly_payout_days', 'next_actions', 'payout_settings_id', 'statement_descriptor', 'status', 'updated_at', 'version', 'weekly_payout_days'];
    protected const TYPES = [
        'automatic_interval_change' => \Flint\Model\PayoutSettingsAutomaticIntervalChange::class,
        'blocked_reasons' => [\Flint\Model\MoneyMovementBlockedReason::class],
        'default_payout_destinations' => ['*' => null],
        'minimum_balance_currency_options' => ['*' => \Flint\Model\Money::class],
        'next_actions' => [\Flint\Model\NextAction::class],
    ] + parent::TYPES;
}
