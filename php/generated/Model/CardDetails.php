<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'visa'|'mastercard'|'amex'|'discover'|'diners'|'jcb'|'unionpay'|'other'|string $brand The card network.
 * @property-read int $exp_month Month the card expires, from 1 to 12.
 * @property-read int $exp_year Four-digit year the card expires.
 * @property-read string $last4 Last four digits of the card number.
 * @property-read 'apple_pay'|'google_pay'|string|null $wallet The wallet the card came from. Absent for a card entered directly.
 */
class CardDetails extends \Flint\FlintObject
{
    protected const FIELDS = ['brand', 'exp_month', 'exp_year', 'last4', 'wallet'];
}
