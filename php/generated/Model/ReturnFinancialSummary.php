<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $collected_money Balances collected from the buyer.
 * @property-read \Flint\Model\Money $credit_adjustment_money Credits added by confirmed, non-canceled resolutions.
 * @property-read \Flint\Model\Money $deduction_money Fees withheld by confirmed, non-canceled resolutions.
 * @property-read \Flint\Model\Money $due_from_buyer_money Balances the buyer owes on confirmed, non-canceled resolutions whose payment has not succeeded.
 * @property-read \Flint\Model\Money $due_to_buyer_money Amount still owed on confirmed, non-canceled resolutions after successful refunds and dispute coverage.
 * @property-read \Flint\Model\Money $refunded_money Refund amounts that succeeded.
 * @property-read \Flint\Model\Money $replacement_total_money Value of replacement merchandise on confirmed, non-canceled resolutions.
 * @property-read \Flint\Model\Money $returned_discount_money Sum of return_value.discount_money across the Return's line items.
 * @property-read \Flint\Model\Money $returned_subtotal_money Sum of return_value.subtotal_money across the Return's line items.
 * @property-read \Flint\Model\Money $returned_tax_money Sum of return_value.tax_money across the Return's line items.
 * @property-read \Flint\Model\Money $returned_total_money Sum of return_value.total_money across the Return's line items.
 */
class ReturnFinancialSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['collected_money', 'credit_adjustment_money', 'deduction_money', 'due_from_buyer_money', 'due_to_buyer_money', 'refunded_money', 'replacement_total_money', 'returned_discount_money', 'returned_subtotal_money', 'returned_tax_money', 'returned_total_money'];
    protected const TYPES = [
        'collected_money' => \Flint\Model\Money::class,
        'credit_adjustment_money' => \Flint\Model\Money::class,
        'deduction_money' => \Flint\Model\Money::class,
        'due_from_buyer_money' => \Flint\Model\Money::class,
        'due_to_buyer_money' => \Flint\Model\Money::class,
        'refunded_money' => \Flint\Model\Money::class,
        'replacement_total_money' => \Flint\Model\Money::class,
        'returned_discount_money' => \Flint\Model\Money::class,
        'returned_subtotal_money' => \Flint\Model\Money::class,
        'returned_tax_money' => \Flint\Model\Money::class,
        'returned_total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
