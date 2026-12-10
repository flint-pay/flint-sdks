<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read RefundWithGiftCardCodesAmountMoney $amount_money
 * @property-read ?list<string> $canceled_shipment_fulfillment_ids
 * @property-read ?list<RefundWithGiftCardCodesChargeAllocationsItem> $charge_allocations
 * @property-read ?list<string> $claimed_credit_note_ids
 * @property-read string $created_at
 * @property-read RefundWithGiftCardCodesCreditAdjustmentMoney $credit_adjustment_money
 * @property-read ?string $credit_note_id
 * @property-read ExpandedCustomerSummary|null $customer
 * @property-read ?string $customer_id
 * @property-read ?string $external_reference_id
 * @property-read ?string $failure_reason
 * @property-read ?list<RefundWithGiftCardCodesGiftCardCodesItem> $gift_card_codes
 * @property-read string|null $idempotency_key
 * @property-read string $initiated_by
 * @property-read ?string $invoice_id
 * @property-read ?list<RefundWithGiftCardCodesLineItemAllocationsItem> $line_item_allocations
 * @property-read string $merchant_id
 * @property-read ?array<array-key, string> $metadata
 * @property-read ExpandedOrderSummary|null $order
 * @property-read ?string $order_edit_id
 * @property-read ?string $order_id
 * @property-read string $origin
 * @property-read ExpandedPaymentIntentSummary|null $payment_intent
 * @property-read ?string $payment_intent_id
 * @property-read ?list<RefundWithGiftCardCodesPaymentRefundsItem> $payment_refunds
 * @property-read ?string $payment_review_id
 * @property-read string|null $pending_reason
 * @property-read string $processed_by
 * @property-read string|null $reason
 * @property-read ?string $reason_message
 * @property-read string $refund_id
 * @property-read bool $refund_platform_fee
 * @property-read ?string $refund_reference
 * @property-read ?string $refunded_at
 * @property-read RefundWithGiftCardCodesRefundedTipMoney $refunded_tip_money
 * @property-read ?string $return_id
 * @property-read ?string $return_resolution_id
 * @property-read string $status
 * @property-read ?string $succeeded_at
 * @property-read ?list<RefundWithGiftCardCodesTaxBreakdownRefundsItem> $tax_breakdown_refunds
 * @property-read ?list<RefundWithGiftCardCodesTenderAllocationsItem> $tender_allocations
 * @property-read ?list<RefundWithGiftCardCodesUnissuedGiftCardRecoveriesItem> $unissued_gift_card_recoveries
 * @property-read string $updated_at
 * @property-read int $version
 * Presence-aware response; omitted optional fields return null. */
final class RefundWithGiftCardCodes extends Model {
    /** @param array{'amount_money': mixed, 'canceled_shipment_fulfillment_ids'?: list<string>, 'charge_allocations'?: list<mixed>, 'claimed_credit_note_ids'?: list<string>, 'created_at': string, 'credit_adjustment_money': mixed, 'credit_note_id'?: string, 'customer'?: mixed, 'customer_id'?: string, 'external_reference_id'?: string, 'failure_reason'?: string, 'gift_card_codes'?: list<mixed>, 'idempotency_key': string|null, 'initiated_by': string, 'invoice_id'?: string, 'line_item_allocations'?: list<mixed>, 'merchant_id': string, 'metadata'?: mixed, 'order'?: mixed, 'order_edit_id'?: string, 'order_id'?: string, 'origin': string, 'payment_intent'?: mixed, 'payment_intent_id'?: string, 'payment_refunds'?: list<mixed>, 'payment_review_id'?: string, 'pending_reason': string|null, 'processed_by': string, 'reason': string|null, 'reason_message'?: string, 'refund_id': string, 'refund_platform_fee': bool, 'refund_reference'?: string, 'refunded_at'?: string, 'refunded_tip_money': mixed, 'return_id'?: string, 'return_resolution_id'?: string, 'status': string, 'succeeded_at'?: string, 'tax_breakdown_refunds'?: list<mixed>, 'tender_allocations'?: list<mixed>, 'unissued_gift_card_recoveries'?: list<mixed>, 'updated_at': string, 'version': int, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('RefundWithGiftCardCodes')); }
    /** Total refunded across all tenders, including `refunded_tip_money`. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return RefundWithGiftCardCodesAmountMoney
     */
    public function getAmountMoney(): RefundWithGiftCardCodesAmountMoney { return $this->get('amount_money'); }
    public function hasAmountMoney(): bool { return $this->has('amount_money'); }
    /** Canceled shipment fulfillment IDs on a fully refunded subscription renewal with reason out_of_stock. Present when the caller can read the order and shipment cancellations have been recorded. Read the order for later changes. [] (Value): string.
     * @return ?list<string>
     */
    public function getCanceledShipmentFulfillmentIds(): ?array { return $this->get('canceled_shipment_fulfillment_ids'); }
    public function hasCanceledShipmentFulfillmentIds(): bool { return $this->has('canceled_shipment_fulfillment_ids'); }
    /** Money returned for each order charge, including subtotal, discount, and tax, combined across payment refunds. [] (Value): {@see RefundWithGiftCardCodesChargeAllocationsItem}. Money returned for one order charge, including subtotal, discount, and tax.
     * @return ?list<RefundWithGiftCardCodesChargeAllocationsItem>
     */
    public function getChargeAllocations(): ?array { return $this->get('charge_allocations'); }
    public function hasChargeAllocations(): bool { return $this->has('charge_allocations'); }
    /** Credit notes whose balances the direct refund claimed. Omitted when the refund was issued through a credit note. [] (Value): string.
     * @return ?list<string>
     */
    public function getClaimedCreditNoteIds(): ?array { return $this->get('claimed_credit_note_ids'); }
    public function hasClaimedCreditNoteIds(): bool { return $this->has('claimed_credit_note_ids'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return string
     */
    public function getCreatedAt(): string { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Money paid for Return resolution credits, included in amount_money. It carries no merchandise, shipping, tax, or tip allocation. Zero for refunds without credits. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return RefundWithGiftCardCodesCreditAdjustmentMoney
     */
    public function getCreditAdjustmentMoney(): RefundWithGiftCardCodesCreditAdjustmentMoney { return $this->get('credit_adjustment_money'); }
    public function hasCreditAdjustmentMoney(): bool { return $this->has('credit_adjustment_money'); }
    /** The credit note that requested the refund or whose balance the direct refund claimed. Omitted if a direct refund claimed more than one note.
     * @return ?string
     */
    public function getCreditNoteId(): ?string { return $this->get('credit_note_id'); }
    public function hasCreditNoteId(): bool { return $this->has('credit_note_id'); }
    /**  anyOf[1] (Value): {@see ExpandedCustomerSummary}. Present only when `expand` includes `customer`; `null` when expanded and there is no related customer. anyOf[2] (Value): null.
     * @return ExpandedCustomerSummary|null
     */
    public function getCustomer(): ExpandedCustomerSummary|null { return $this->get('customer'); }
    public function hasCustomer(): bool { return $this->has('customer'); }
    /** ID of the customer on the refunded order or payment. Absent when neither has one.
     * @return ?string
     */
    public function getCustomerId(): ?string { return $this->get('customer_id'); }
    public function hasCustomerId(): bool { return $this->has('customer_id'); }
    /** Caller-owned identifier for this resource in an external system. maxLength: 255.
     * @return ?string
     */
    public function getExternalReferenceId(): ?string { return $this->get('external_reference_id'); }
    public function hasExternalReferenceId(): bool { return $this->has('external_reference_id'); }
    /** Why a refund failed or a payment refund was canceled. Check the remaining refundable amount before retrying a failed or canceled refund. An active dispute blocks refunds on its payment. If the buyer won, their bank returned the disputed money. A payment_returned refund that failed with refund_abandoned can't be retried through Flint: the money is in your balance. Flint hasn't repaid the buyer. Repay them another way if you haven't already. Fix the cause, then create a new refund with a new idempotency key. Unknown provider values are returned as refund_failed. Value enum: "expired_or_canceled_card", "lost_or_stolen_card", "insufficient_funds", "insufficient_available_balance", "declined", "merchant_request", "payment_disputed", "already_refunded", "amount_exceeds_refundable", "refund_abandoned", "payment_refund_failed", "payment_refund_not_attempted", "refund_failed".
     * @return ?string
     */
    public function getFailureReason(): ?string { return $this->get('failure_reason'); }
    public function hasFailureReason(): bool { return $this->has('failure_reason'); }
    /** New gift card codes recovered only within 24 hours of the original command and only while each code remains current. Omitted after the recovery window and never returned by ordinary refund reads or events. [] (Value): {@see RefundWithGiftCardCodesGiftCardCodesItem}. The code of a gift card issued by a refund, returned once in the refund result with its `gift_card_id`.
     * @return ?list<RefundWithGiftCardCodesGiftCardCodesItem>
     */
    public function getGiftCardCodes(): ?array { return $this->get('gift_card_codes'); }
    public function hasGiftCardCodes(): bool { return $this->has('gift_card_codes'); }
    /**  anyOf[1] (Value): (string or null). The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getIdempotencyKey(): string|null { return $this->get('idempotency_key'); }
    public function hasIdempotencyKey(): bool { return $this->has('idempotency_key'); }
    /** Who decided to make this refund: `merchant` for you or your integration, `flint` for a refund Flint made on its own to return a payment it couldn't accept. Unlike a Return's `initiated_by`, it doesn't say which credential asked. Read-only. Value enum: "merchant", "flint".
     * @return string
     */
    public function getInitiatedBy(): string { return $this->get('initiated_by'); }
    public function hasInitiatedBy(): bool { return $this->has('initiated_by'); }
    /** The invoice for a refund issued through a credit note or a direct refund that claimed credit from a note.
     * @return ?string
     */
    public function getInvoiceId(): ?string { return $this->get('invoice_id'); }
    public function hasInvoiceId(): bool { return $this->has('invoice_id'); }
    /** How the refund applied to each order line item it covered, with quantity, tax, and adjustments. [] (Value): {@see RefundWithGiftCardCodesLineItemAllocationsItem}. How a refund applied to one order line item: quantity, refunded amount, tax, adjustments, and modifier allocations.
     * @return ?list<RefundWithGiftCardCodesLineItemAllocationsItem>
     */
    public function getLineItemAllocations(): ?array { return $this->get('line_item_allocations'); }
    public function hasLineItemAllocations(): bool { return $this->has('line_item_allocations'); }
    /** ID of the merchant this resource belongs to.
     * @return string
     */
    public function getMerchantId(): string { return $this->get('merchant_id'); }
    public function hasMerchantId(): bool { return $this->has('merchant_id'); }
    /** Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. * (Value): string. maxLength: 4096.
     * @return ?array<array-key, string>
     */
    public function getMetadata(): ?array { return $this->get('metadata'); }
    public function hasMetadata(): bool { return $this->has('metadata'); }
    /**  anyOf[1] (Value): {@see ExpandedOrderSummary}. Present only when `expand` includes `order`; `null` when expanded and there is no related order. anyOf[2] (Value): null.
     * @return ExpandedOrderSummary|null
     */
    public function getOrder(): ExpandedOrderSummary|null { return $this->get('order'); }
    public function hasOrder(): bool { return $this->has('order'); }
    /** ID of the paid-order edit that created this refund. Present only on refunds issued through an order edit.
     * @return ?string
     */
    public function getOrderEditId(): ?string { return $this->get('order_edit_id'); }
    public function hasOrderEditId(): bool { return $this->has('order_edit_id'); }
    /** ID of the order the refund was issued against. For a refund with `reason` `payment_returned`, the order the returned payment was for; the order never received this money. Absent for a refund of a payment that has no order, and for a standalone gift card refund.
     * @return ?string
     */
    public function getOrderId(): ?string { return $this->get('order_id'); }
    public function hasOrderId(): bool { return $this->has('order_id'); }
    /** `flint` for a refund created in Flint, or `provider_dashboard` for a refund made outside Flint on a payment Flint created. Value enum: "flint", "provider_dashboard", "imported".
     * @return string
     */
    public function getOrigin(): string { return $this->get('origin'); }
    public function hasOrigin(): bool { return $this->has('origin'); }
    /**  anyOf[1] (Value): {@see ExpandedPaymentIntentSummary}. Present only when `expand` includes `payment_intent`; `null` when expanded and there is no related payment intent. anyOf[2] (Value): null.
     * @return ExpandedPaymentIntentSummary|null
     */
    public function getPaymentIntent(): ExpandedPaymentIntentSummary|null { return $this->get('payment_intent'); }
    public function hasPaymentIntent(): bool { return $this->has('payment_intent'); }
    /** ID of the payment the refund was issued against, when it targeted one payment. `payment_refunds` lists every payment it returned money through.
     * @return ?string
     */
    public function getPaymentIntentId(): ?string { return $this->get('payment_intent_id'); }
    public function hasPaymentIntentId(): bool { return $this->has('payment_intent_id'); }
    /** The part of the refund returned through each payment, with its own status. Absent when the refund was all gift card credit or store credit. [] (Value): {@see RefundWithGiftCardCodesPaymentRefundsItem}. The part of a refund returned through one payment, with the amount, tip, status, and any failure reason.
     * @return ?list<RefundWithGiftCardCodesPaymentRefundsItem>
     */
    public function getPaymentRefunds(): ?array { return $this->get('payment_refunds'); }
    public function hasPaymentRefunds(): bool { return $this->has('payment_refunds'); }
    /** ID of the payment review whose decline created this refund. Present only on refunds issued for a declined review.
     * @return ?string
     */
    public function getPaymentReviewId(): ?string { return $this->get('payment_review_id'); }
    public function hasPaymentReviewId(): bool { return $this->has('payment_review_id'); }
    /** Value enum: "manual_review", "awaiting_split_recovery", null. anyOf[1] (Value): (string or null). Why a pending refund is waiting. `null` when the refund has no reported hold or its status is no longer `pending`. Value enum: "manual_review", "awaiting_split_recovery", null. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getPendingReason(): string|null { return $this->get('pending_reason'); }
    public function hasPendingReason(): bool { return $this->has('pending_reason'); }
    /** Who moved or is moving the money for this refund. Flint processes refunds through a processor or a gift card; merchant means the merchant returned the money outside Flint and recorded it here. Existing refunds are processed by Flint. Value enum: "flint", "merchant".
     * @return string
     */
    public function getProcessedBy(): string { return $this->get('processed_by'); }
    public function hasProcessedBy(): bool { return $this->has('processed_by'); }
    /** Value enum: "duplicate", "fraudulent", "requested_by_customer", "defective_product", "wrong_item_shipped", "never_received", "not_as_described", "arrived_too_late", "customer_changed_mind", "better_price_found", "accidental_order", "other", "out_of_stock", "payment_returned", null. anyOf[1] (Value): (string or null). Why the refund was issued. It never changes how the money moves. The buyer's refund receipt shows it only for `requested_by_customer`, `duplicate`, `defective_product`, `wrong_item_shipped`, `never_received`, `not_as_described`, `arrived_too_late`, `accidental_order`, and `out_of_stock`. Only Flint sets `payment_returned`, and it can't be sent in requests. `null` when no reason was recorded. Value enum: "duplicate", "fraudulent", "requested_by_customer", "defective_product", "wrong_item_shipped", "never_received", "not_as_described", "arrived_too_late", "customer_changed_mind", "better_price_found", "accidental_order", "other", "out_of_stock", "payment_returned", null. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getReason(): string|null { return $this->get('reason'); }
    public function hasReason(): bool { return $this->has('reason'); }
    /** Note explaining the refund, up to 1,024 characters.
     * @return ?string
     */
    public function getReasonMessage(): ?string { return $this->get('reason_message'); }
    public function hasReasonMessage(): bool { return $this->has('reason_message'); }
    /** Unique identifier for this refund, prefixed `ref_`.
     * @return string
     */
    public function getRefundId(): string { return $this->get('refund_id'); }
    public function hasRefundId(): bool { return $this->has('refund_id'); }
    /** Whether the request asked to return the platform fee on the payments this refund refunds (refund_platform_fee). Each payment refund's refunded_platform_fee_money is what it returns.
     * @return bool
     */
    public function getRefundPlatformFee(): bool { return $this->get('refund_platform_fee'); }
    public function hasRefundPlatformFee(): bool { return $this->has('refund_platform_fee'); }
    /** The merchant's opaque check, wire, or other reference for money returned outside Flint, preserved exactly. Present only when processed_by is merchant and a reference was supplied. external_reference_id is the merchant's own refund ID. minLength: 1. maxLength: 255.
     * @return ?string
     */
    public function getRefundReference(): ?string { return $this->get('refund_reference'); }
    public function hasRefundReference(): bool { return $this->has('refund_reference'); }
    /** When the merchant reports that the money was returned outside Flint. Present only when processed_by is merchant. Format: date-time.
     * @return ?string
     */
    public function getRefundedAt(): ?string { return $this->get('refunded_at'); }
    public function hasRefundedAt(): bool { return $this->has('refunded_at'); }
    /** Share of `amount_money` that refunds tips. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return RefundWithGiftCardCodesRefundedTipMoney
     */
    public function getRefundedTipMoney(): RefundWithGiftCardCodesRefundedTipMoney { return $this->get('refunded_tip_money'); }
    public function hasRefundedTipMoney(): bool { return $this->has('refunded_tip_money'); }
    /** ID of the return this refund paid out. Present only on refunds issued by a return.
     * @return ?string
     */
    public function getReturnId(): ?string { return $this->get('return_id'); }
    public function hasReturnId(): bool { return $this->has('return_id'); }
    /** ID of the return resolution that issued this refund. Present only on refunds issued by a return.
     * @return ?string
     */
    public function getReturnResolutionId(): ?string { return $this->get('return_resolution_id'); }
    public function hasReturnResolutionId(): bool { return $this->has('return_resolution_id'); }
    /** Summary of payment_refunds and tender_allocations. Only failed is final: succeeded and partially_succeeded can still change when a bank rejects a refund after accepting it. A refund Flint made to return a payment it couldn't accept goes from succeeded back to pending, with pending_reason manual_review, when a bank reverses it. Follow refund.created when it is accepted, refund.succeeded, refund.partially_succeeded, or refund.failed when its outcome changes, and refund.updated for other changes. Value enum: "pending", "succeeded", "partially_succeeded", "failed".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** When `status` first became `succeeded`. For a refund with `payment_refunds` or `tender_allocations`, it's when the last of them first succeeded, so it equals the latest `succeeded_at` among them. For a refund Flint processes, it's when Flint recorded the outcome; with `processed_by` `merchant`, it equals `refunded_at`. Present only while `status` is `succeeded`; absent for every other status, including `partially_succeeded` and a refund that failed after it succeeded. A refund that succeeds again shows its first success time. Format: date-time.
     * @return ?string
     */
    public function getSucceededAt(): ?string { return $this->get('succeeded_at'); }
    public function hasSucceededAt(): bool { return $this->has('succeeded_at'); }
    /** Tax reversed on order-level charges and flat taxes, one entry per tax breakdown. Tax reversed on line items is in `line_item_allocations[].tax_breakdown_refunds`. [] (Value): {@see RefundWithGiftCardCodesTaxBreakdownRefundsItem}. The tax refunded for one tax breakdown on an order.
     * @return ?list<RefundWithGiftCardCodesTaxBreakdownRefundsItem>
     */
    public function getTaxBreakdownRefunds(): ?array { return $this->get('tax_breakdown_refunds'); }
    public function hasTaxBreakdownRefunds(): bool { return $this->has('tax_breakdown_refunds'); }
    /** Every tender the refund drew from, payment or gift card, with its amount, tip share, status, and destination. [] (Value): {@see RefundWithGiftCardCodesTenderAllocationsItem}. One tender's share of a refund, listed in the refund's tender allocations.
     * @return ?list<RefundWithGiftCardCodesTenderAllocationsItem>
     */
    public function getTenderAllocations(): ?array { return $this->get('tender_allocations'); }
    public function hasTenderAllocations(): bool { return $this->has('tender_allocations'); }
    /** Cash returned after an unissued gift card purchase refund failed. Return it through a new refund against payment_intent_id and order_line_item_id. It does not issue another card. Source remaining and pending amounts describe the entire original settlement allocation; repeated entries for that source are not additive. [] (Value): {@see RefundWithGiftCardCodesUnissuedGiftCardRecoveriesItem}. Details of a gift card purchase refunded before the card was issued, including the amounts recovered.
     * @return ?list<RefundWithGiftCardCodesUnissuedGiftCardRecoveriesItem>
     */
    public function getUnissuedGiftCardRecoveries(): ?array { return $this->get('unissued_gift_card_recoveries'); }
    public function hasUnissuedGiftCardRecoveries(): bool { return $this->has('unissued_gift_card_recoveries'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return string
     */
    public function getUpdatedAt(): string { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
    /** Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: uint64. minimum: 1.
     * @return int
     */
    public function getVersion(): int { return $this->get('version'); }
    public function hasVersion(): bool { return $this->has('version'); }
}
