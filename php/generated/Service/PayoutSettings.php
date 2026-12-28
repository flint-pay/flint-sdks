<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type UpdatePayoutSettingsRequest array{
 *   default_payout_destinations?: array<string, string>, // Makes each listed destination the default for its currency, keyed by currency code. Currencies you leave out keep their default. Each destination must be `active` and in that currency. A currency's default can't be removed, only replaced, so values can't be null. Requires expected_version.
 *   delay_days_override?: int|null, // Days, 0 through 31, a payment stays pending before its funds become available, in place of the account's default. Send null to go back to the default.
 *   expected_version?: int, // Expected version of the payout settings. Required when sending default_payout_destinations, minimum_balance_currency_options, monthly_payout_days, or weekly_payout_days, including empty collections and supported null clears. A stale value returns 409 VERSION_CONFLICT; retrieve the settings and rebuild the request before retrying.
 *   interval?: 'manual'|'daily'|'weekly'|'monthly', // When Flint sends available funds: daily, weekly on weekly_payout_days, monthly on monthly_payout_days, or manual, which sends nothing until you create a payout. weekly and monthly need their day list in the same request.
 *   minimum_balance_currency_options?: array<string, Money|null>, // Amount to keep in your balance instead of paying it out, keyed by uppercase ISO 4217 currency code, such as USD. Each value's currency must match its key and its amount can't be negative. Set a currency to null to remove its minimum.
 *   monthly_payout_days?: list<int>, // Up to 30 days of the month, 1 through 31, on which monthly payouts are sent. Send it with interval monthly; it is rejected with any other interval.
 *   statement_descriptor?: string|null, // Text shown on your bank statement for payouts, 22 characters or fewer. Send null to clear it.
 *   weekly_payout_days?: list<'monday'|'tuesday'|'wednesday'|'thursday'|'friday'>, // Up to four weekdays on which weekly payouts are sent, monday through friday. Send it with interval weekly; it is rejected with any other interval.
 * }
 */
final class PayoutSettings extends \Flint\Core\Service
{
    /**
     * Get payout settings
     *
     * @throws \Flint\FlintException
     */
    public function get(): \Flint\Model\PayoutSettings
    {
        return $this->api->call('GET /v1/payout-settings', [], null, null);
    }

    /**
     * Update payout settings
     *
     * @param UpdatePayoutSettingsRequest $params
     * @throws \Flint\FlintException
     */
    public function update(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PayoutSettings
    {
        return $this->api->call('PATCH /v1/payout-settings', [], $params, $idempotencyKey);
    }
}
