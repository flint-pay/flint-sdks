<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $available_credit_money Account credit Flint holds for you that hasn't been applied yet, unsigned. Each application lowers both amounts and records a credit_applied entry.
 * @property-read string $currency ISO 4217 currency code.
 * @property-read string $merchant_billing_balance_id Stable identifier for this billing account and currency balance projection.
 * @property-read string $observed_at RFC3339 timestamp for the balance snapshot.
 * @property-read \Flint\Model\Money $outstanding_money What you owe Flint now, unsigned. Available credit isn't subtracted: credit lowers this amount only when Flint applies it, which records a credit_applied entry.
 * @property-read string|null $past_due_at Due date of the oldest unpaid past-due amount, as an RFC 3339 UTC timestamp. Omitted when nothing is past due.
 * @property-read \Flint\Model\Money $past_due_money Amount that is past its due date and still unpaid. Zero when nothing is past due.
 * @property-read string|null $payout_hold_at Time at which Flint holds payouts if the suspendable past-due amount is still unpaid and totals at least 25 major currency units in this currency (25 USD for USD billing), as an RFC 3339 UTC timestamp. Flint attempts collection from the available balance before holding payouts. The hold can begin later than this while a collection is in progress. Payouts are actually held when `readiness.payouts.status_reason` on the Merchant is `billing_suspended`. Omitted when no hold is scheduled, including when suspendable past-due amounts in this currency are below that floor or the only past-due amounts never hold payouts.
 */
class MerchantBillingBalance extends \Flint\FlintObject
{
    protected const FIELDS = ['available_credit_money', 'currency', 'merchant_billing_balance_id', 'observed_at', 'outstanding_money', 'past_due_at', 'past_due_money', 'payout_hold_at'];
    protected const TYPES = [
        'available_credit_money' => \Flint\Model\Money::class,
        'outstanding_money' => \Flint\Model\Money::class,
        'past_due_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
