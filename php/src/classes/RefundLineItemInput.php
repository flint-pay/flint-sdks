<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<RefundLineItemAdjustmentRefundInInput|array<array-key, mixed>|\stdClass> $adjustment_refunds
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $amount_money
 * @property-read array{'amount': string, 'currency': string}|object $expected_amount_money
 * @property-read string $order_line_item_id
 * @property-read int $quantity
 * @property-read list<RefundLineItemAdjustmentInInput|array<array-key, mixed>|\stdClass> $refund_adjustments
 * @property-read RefundAdjustmentAuditInput|array<array-key, mixed>|\stdClass $tax_adjustment_audit
 * @property-read RefundAdjustmentReasonRequestInput|array<array-key, mixed>|\stdClass $tax_adjustment_reason
 * @property-read list<RefundTaxBreakdownRefundInInput|array<array-key, mixed>|\stdClass> $tax_breakdown_refunds
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $tax_money
 * @property-read string $tax_refund_mode
 * Presence-aware input; omitted fields throw when accessed. */
final class RefundLineItemInput extends Model {
    /** @param array{'adjustment_refunds'?: list<RefundLineItemAdjustmentRefundInInput|array<array-key, mixed>|\stdClass>, 'amount_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'expected_amount_money'?: array{'amount': string, 'currency': string}|object, 'order_line_item_id': string, 'quantity'?: int, 'refund_adjustments'?: list<RefundLineItemAdjustmentInInput|array<array-key, mixed>|\stdClass>, 'tax_adjustment_audit'?: RefundAdjustmentAuditInput|array<array-key, mixed>|\stdClass, 'tax_adjustment_reason'?: RefundAdjustmentReasonRequestInput|array<array-key, mixed>|\stdClass, 'tax_breakdown_refunds'?: list<RefundTaxBreakdownRefundInInput|array<array-key, mixed>|\stdClass>, 'tax_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'tax_refund_mode'?: string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('RefundLineItemInput')); }
    /** Amounts to refund back against adjustments withheld by earlier refunds of this line. Each uses the adjustment's remaining value, not the line's again. [] (Value): {@see RefundLineItemAdjustmentRefundInInput}. An amount to refund back against an earlier line item adjustment, identified by `refund_line_item_adjustment_id`.
     * @return list<RefundLineItemAdjustmentRefundInInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When adjustment_refunds is omitted; use hasAdjustmentRefunds() or valueOrDefault().
     */
    public function getAdjustmentRefunds(): array { return $this->get('adjustment_refunds'); }
    public function hasAdjustmentRefunds(): bool { return $this->has('adjustment_refunds'); }
    /** Amount to refund for this line before `refund_adjustments`. Send either `quantity` or `amount_money`. Omit both to refund the line's remaining value and quantity. Released subscription credit can leave refundable money even when the remaining quantity is zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When amount_money is omitted; use hasAmountMoney() or valueOrDefault().
     */
    public function getAmountMoney(): mixed { return $this->get('amount_money'); }
    public function hasAmountMoney(): bool { return $this->has('amount_money'); }
    /** Positive refund amount you confirmed for this quantity after tax and adjustments, in the refund's currency. Requires quantity. A mismatch returns 409 VERSION_CONFLICT with the current amount in details[].current_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code. amount (Required): integer string. Use an integer string (decimal digits), not a floating-point number. Format: int64. minimum: 1. Amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a floating-point number. Format: int64. minimum: 0. currency (Required): string. Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     * @return array{'amount': string, 'currency': string}|object
     * @throws SdkError When expected_amount_money is omitted; use hasExpectedAmountMoney() or valueOrDefault().
     */
    public function getExpectedAmountMoney(): array|object { return $this->get('expected_amount_money'); }
    public function hasExpectedAmountMoney(): bool { return $this->has('expected_amount_money'); }
    /** ID of the order line item to refund. minLength: 1. Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     * @return string
     * @throws SdkError When order_line_item_id is omitted; use hasOrderLineItemId() or valueOrDefault().
     */
    public function getOrderLineItemId(): string { return $this->get('order_line_item_id'); }
    public function hasOrderLineItemId(): bool { return $this->has('order_line_item_id'); }
    /** Whole-number quantity; fractional quantities are not supported. Format: int64.
     * @return int
     * @throws SdkError When quantity is omitted; use hasQuantity() or valueOrDefault().
     */
    public function getQuantity(): int { return $this->get('quantity'); }
    public function hasQuantity(): bool { return $this->has('quantity'); }
    /** Amounts to withhold from this line's refund, such as a restocking fee. Together they must be less than the amount the line would otherwise refund. [] (Value): {@see RefundLineItemAdjustmentInInput}. An adjustment to apply to a refunded line item, such as a restocking fee or withheld amount, and whether it applies to the gross amount or tax.
     * @return list<RefundLineItemAdjustmentInInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When refund_adjustments is omitted; use hasRefundAdjustments() or valueOrDefault().
     */
    public function getRefundAdjustments(): array { return $this->get('refund_adjustments'); }
    public function hasRefundAdjustments(): bool { return $this->has('refund_adjustments'); }
    /** Who made the adjustment and where it came from, kept for your audit trail. Required when `tax_refund_mode` is `explicit`, and not allowed otherwise. Who made a manual tax adjustment on a refund line item and where it came from, for audit purposes.
     * @return RefundAdjustmentAuditInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When tax_adjustment_audit is omitted; use hasTaxAdjustmentAudit() or valueOrDefault().
     */
    public function getTaxAdjustmentAudit(): mixed { return $this->get('tax_adjustment_audit'); }
    public function hasTaxAdjustmentAudit(): bool { return $this->has('tax_adjustment_audit'); }
    /** Why you are refunding less tax than calculated. Required when `tax_refund_mode` is `explicit`, and not allowed otherwise. The reason to record for a refund adjustment, as a `code` with an optional description.
     * @return RefundAdjustmentReasonRequestInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When tax_adjustment_reason is omitted; use hasTaxAdjustmentReason() or valueOrDefault().
     */
    public function getTaxAdjustmentReason(): mixed { return $this->get('tax_adjustment_reason'); }
    public function hasTaxAdjustmentReason(): bool { return $this->has('tax_adjustment_reason'); }
    /** Tax to refund from jurisdiction rows on the line in `explicit` mode. The amounts must add up to `tax_money`. Omit when refunding zero tax or when the line's tax is entirely combined US automatic tax. [] (Value): {@see RefundTaxBreakdownRefundInInput}. The tax to refund for one tax breakdown, identified by `tax_breakdown_id`, when setting tax refunds explicitly.
     * @return list<RefundTaxBreakdownRefundInInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When tax_breakdown_refunds is omitted; use hasTaxBreakdownRefunds() or valueOrDefault().
     */
    public function getTaxBreakdownRefunds(): array { return $this->get('tax_breakdown_refunds'); }
    public function hasTaxBreakdownRefunds(): bool { return $this->has('tax_breakdown_refunds'); }
    /** Tax to refund for this line. Required when `tax_refund_mode` is `explicit`, and not allowed otherwise. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When tax_money is omitted; use hasTaxMoney() or valueOrDefault().
     */
    public function getTaxMoney(): mixed { return $this->get('tax_money'); }
    public function hasTaxMoney(): bool { return $this->has('tax_money'); }
    /** Whether Flint calculates the tax refunded (`automatic`, the default) or you set it with `tax_money` (`explicit`). Value enum: "automatic", "explicit".
     * @return string
     * @throws SdkError When tax_refund_mode is omitted; use hasTaxRefundMode() or valueOrDefault().
     */
    public function getTaxRefundMode(): string { return $this->get('tax_refund_mode'); }
    public function hasTaxRefundMode(): bool { return $this->has('tax_refund_mode'); }
}
