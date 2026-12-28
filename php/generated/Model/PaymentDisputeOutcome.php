<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Principal disputed or returned in this case, in the case currency. Excludes fees.
 * @property-read string $opened_at When the payment provider recorded the case, including any inquiry it escalated from.
 * @property-read \Flint\Model\Money|null $reversed_money Confirmed net principal finally reversed in this case, after any reinstatement of principal. Excludes fees and refunds. Zero means the confirmed net reversal is zero. Omitted when the net amount is not yet known.
 * @property-read 'open'|'won'|'lost'|'bank_return'|'prevented'|'other'|string $status The issuer's case status, independent of the amount reversed. New values may be added. Read reversed_money for any confirmed amount.
 */
class PaymentDisputeOutcome extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'opened_at', 'reversed_money', 'status'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'reversed_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
