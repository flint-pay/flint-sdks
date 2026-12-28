<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The assessed fee: the policy's fixed amount, or its percent of base_outstanding_money.
 * @property-read string $assessed_at When the fee was assessed.
 * @property-read \Flint\Model\Money $base_outstanding_money The unpaid balance the fee was calculated from, excluding late fees, captured at assessment.
 * @property-read string $invoice_id Invoice that owns this late fee.
 * @property-read string $invoice_late_fee_id Flint invoice late fee ID.
 * @property-read string|null $invoice_schedule_entry_id The schedule entry this fee applies to. Absent on an invoice without a schedule, where the fee applies to the whole invoice. Each invoice, or each entry, takes at most one fee, even after a waiver.
 * @property-read \Flint\Model\InvoiceLateFeePolicyFixed|\Flint\Model\InvoiceLateFeePolicyPercentage|null $late_fee_policy The late fee policy from payment_terms_snapshot, copied when the fee was assessed. `null` when no policy was captured.
 * @property-read \Flint\Model\Money $outstanding_money What is still owed on this fee: amount_money - paid_money - waived_money - written_off_money, never below zero.
 * @property-read \Flint\Model\Money $paid_money Payments applied to this fee, minus reversed payments. Dispute losses don't reduce it.
 * @property-read list<'waive'|string> $supported_actions Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of the caller's permissions; each action still requires its route's scope. Always [] when no action is available.
 * @property-read string|null $waived_at When the fee was waived. Absent unless it was waived.
 * @property-read \Flint\Model\Money $waived_money The amount waived. A waiver removes the fee's whole outstanding amount at that time, so it is less than amount_money when part of the fee was already paid.
 * @property-read string|null $waiver_reason_message Why the fee was waived, as given when waiving it.
 * @property-read \Flint\Model\Money $written_off_money The part of this fee written off when the invoice was marked uncollectible.
 */
class InvoiceLateFee extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'assessed_at', 'base_outstanding_money', 'invoice_id', 'invoice_late_fee_id', 'invoice_schedule_entry_id', 'late_fee_policy', 'outstanding_money', 'paid_money', 'supported_actions', 'waived_at', 'waived_money', 'waiver_reason_message', 'written_off_money'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'base_outstanding_money' => \Flint\Model\Money::class,
        'late_fee_policy' => ['type' => ['fixed' => \Flint\Model\InvoiceLateFeePolicyFixed::class, 'percentage' => \Flint\Model\InvoiceLateFeePolicyPercentage::class]],
        'outstanding_money' => \Flint\Model\Money::class,
        'paid_money' => \Flint\Model\Money::class,
        'waived_money' => \Flint\Model\Money::class,
        'written_off_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
