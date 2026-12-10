<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read int $attempted_payment_count
 * @property-read int $checked_in_ticket_count
 * @property-read string $computed_at
 * @property-read ?list<MoneyValue> $dispute_lost_totals
 * @property-read int $failed_payment_count
 * @property-read int $paid_order_count
 * @property-read list<MoneyValue> $paid_totals
 * @property-read list<MoneyValue> $refunded_totals
 * Presence-aware response; omitted optional fields return null. */
final class WebhookSnapshotPaymentLinkSalesSummary extends Model {
    /** @param array{'attempted_payment_count': int, 'checked_in_ticket_count': int, 'computed_at': string, 'dispute_lost_totals'?: list<mixed>, 'failed_payment_count': int, 'paid_order_count': int, 'paid_totals': list<mixed>, 'refunded_totals': list<mixed>, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('WebhookSnapshotPaymentLinkSalesSummary')); }
    /** All recorded card attempts from this link, including pending attempts and retries. Format: int64.
     * @return int
     */
    public function getAttemptedPaymentCount(): int { return $this->get('attempted_payment_count'); }
    public function hasAttemptedPaymentCount(): bool { return $this->has('attempted_payment_count'); }
    /** Tickets for this payment link that are checked in now, counted when the summary is read. Undoing a check-in or voiding a ticket lowers it. 0 for links that have issued no tickets. Format: int32. minimum: 0.
     * @return int
     */
    public function getCheckedInTicketCount(): int { return $this->get('checked_in_ticket_count'); }
    public function hasCheckedInTicketCount(): bool { return $this->has('checked_in_ticket_count'); }
    /** UTC time at which the summary was computed, at second precision. Format: date-time.
     * @return string
     */
    public function getComputedAt(): string { return $this->get('computed_at'); }
    public function hasComputedAt(): bool { return $this->has('computed_at'); }
    /** Principal lost to disputes in integer minor units on the same paid orders as paid_totals. One Money object per currency with paid orders, sorted by currency, including zero when there are no losses. Empty array when there are no paid orders. [] (Value): {@see MoneyValue}. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?list<MoneyValue>
     */
    public function getDisputeLostTotals(): ?array { return $this->get('dispute_lost_totals'); }
    public function hasDisputeLostTotals(): bool { return $this->has('dispute_lost_totals'); }
    /** Recorded failed card attempts from this link. A successful retry does not erase previous failures. Format: int64.
     * @return int
     */
    public function getFailedPaymentCount(): int { return $this->get('failed_payment_count'); }
    public function hasFailedPaymentCount(): bool { return $this->has('failed_payment_count'); }
    /** Number of orders whose collection has completed, across all currencies, including fully and partially refunded orders. Format: int64.
     * @return int
     */
    public function getPaidOrderCount(): int { return $this->get('paid_order_count'); }
    public function hasPaidOrderCount(): bool { return $this->has('paid_order_count'); }
    /** Gross paid totals in integer minor units, one Money object per currency with paid orders, sorted by currency. Refunds are not subtracted. Empty array when there are no paid orders. [] (Value): {@see MoneyValue}. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return list<MoneyValue>
     */
    public function getPaidTotals(): array { return $this->get('paid_totals'); }
    public function hasPaidTotals(): bool { return $this->has('paid_totals'); }
    /** Refunded totals in integer minor units on the same paid orders as paid_totals. One Money object per currency with paid orders, sorted by currency, including zero when nothing was refunded. Empty array when there are no paid orders. [] (Value): {@see MoneyValue}. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return list<MoneyValue>
     */
    public function getRefundedTotals(): array { return $this->get('refunded_totals'); }
    public function hasRefundedTotals(): bool { return $this->has('refunded_totals'); }
}
