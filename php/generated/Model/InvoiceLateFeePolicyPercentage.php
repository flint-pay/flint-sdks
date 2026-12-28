<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money|null $amount_money Fixed fee in the invoice currency. Required for fixed and omitted for percentage.
 * @property-read 'manual'|'automatic'|string|null $application_mode Whether Flint applies the one-time fee automatically after the grace period. Omission defaults to manual. Frozen when the invoice is issued.
 * @property-read int $grace_period_days Calendar days from the start of due_date in the invoice timezone (UTC when absent) before a late fee is eligible. Never eligible before the due date ends. An on_receipt term requires at least 1 day.
 * @property-read int|float $percent Percentage applied to the fee base_outstanding_money.
 * @property-read 'percentage'|string $type How the one-time late fee is calculated.
 */
class InvoiceLateFeePolicyPercentage extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'application_mode', 'grace_period_days', 'percent', 'type'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
