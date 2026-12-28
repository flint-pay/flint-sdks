<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'checking'|'savings'|'other'|string|null $account_type The kind of bank account.
 * @property-read string|null $bank_name Name of the bank that holds the account.
 * @property-read string|null $last4 Last four digits of the bank account number.
 */
class PaymentSourceAchDebitSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['account_type', 'bank_name', 'last4'];
}
