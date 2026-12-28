<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $attempted_payment_count All recorded card attempts from this link, including pending attempts and retries.
 * @property-read int $checked_in_ticket_count Tickets for this payment link that are checked in now, counted when the summary is read. Undoing a check-in or voiding a ticket lowers it. 0 for links that have issued no tickets.
 * @property-read string $computed_at UTC time at which the summary was computed, at second precision.
 * @property-read list<\Flint\Model\Money> $dispute_lost_totals Principal lost to disputes in integer minor units on the same paid orders as paid_totals. One Money object per currency with paid orders, sorted by currency, including zero when there are no losses. Empty array when there are no paid orders.
 * @property-read int $failed_payment_count Recorded failed card attempts from this link. A successful retry does not erase previous failures.
 * @property-read int $paid_order_count Number of orders whose collection has completed, across all currencies, including fully and partially refunded orders.
 * @property-read list<\Flint\Model\Money> $paid_totals Gross paid totals in integer minor units, one Money object per currency with paid orders, sorted by currency. Refunds are not subtracted. Empty array when there are no paid orders.
 * @property-read list<\Flint\Model\Money> $refunded_totals Refunded totals in integer minor units on the same paid orders as paid_totals. One Money object per currency with paid orders, sorted by currency, including zero when nothing was refunded. Empty array when there are no paid orders.
 */
class PaymentLinkSalesSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['attempted_payment_count', 'checked_in_ticket_count', 'computed_at', 'dispute_lost_totals', 'failed_payment_count', 'paid_order_count', 'paid_totals', 'refunded_totals'];
    protected const TYPES = [
        'dispute_lost_totals' => [\Flint\Model\Money::class],
        'paid_totals' => [\Flint\Model\Money::class],
        'refunded_totals' => [\Flint\Model\Money::class],
    ] + parent::TYPES;
}
