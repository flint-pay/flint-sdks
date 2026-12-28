<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $credited_money Credit note credit allocated to this invoice, minus reversed allocations. Unallocated credit is not included.
 * @property-read \Flint\Model\Money $currently_due_money The amount selected for the next online payment. With schedule_entries, it is the outstanding amount of the next eligible entry whose due date has started. It is 0 when there is no selected amount. Check supported_actions or buyer_actions to determine what you can do now.
 * @property-read \Flint\Model\Money $late_fee_money Late fees assessed after issue, minus waivers, including amounts since paid or written off. Itemized in late_fees. Excluded from pricing_amounts.total_money: the invoice bills pricing_amounts.total_money plus late_fee_money.
 * @property-read \Flint\Model\Money $net_collected_money paid_money minus refunded_money, never below zero. Dispute losses do not reduce this invoice amount.
 */
class InvoiceSettlementAmounts extends \Flint\Model\SettlementAmounts
{
    protected const FIELDS = ['credited_money', 'currently_due_money', 'late_fee_money', 'net_collected_money'];
    protected const TYPES = [
        'credited_money' => \Flint\Model\Money::class,
        'currently_due_money' => \Flint\Model\Money::class,
        'late_fee_money' => \Flint\Model\Money::class,
        'net_collected_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
