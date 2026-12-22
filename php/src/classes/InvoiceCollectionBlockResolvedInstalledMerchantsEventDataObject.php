<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<string> $cc_emails
 * @property-read ?string $closed_at
 * @property-read InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObjectCollectionBuyerInitiated|InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObjectCollectionAutomatic|InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObjectCollectionExternal|\stdClass $collection
 * @property-read string $collection_block_status
 * @property-read string $created_at
 * @property-read ?string $currently_due_schedule_entry_id
 * @property-read ExpandedCustomerSummary|null $customer
 * @property-read ?string $customer_id
 * @property-read ?string $delivery_mode
 * @property-read ?string $due_date
 * @property-read string|null $external_reference_id
 * @property-read string|null $footer
 * @property-read string|null $idempotency_key
 * @property-read string $invoice_id
 * @property-read ?string $invoice_number
 * @property-read bool $is_overdue
 * @property-read ?string $issued_at
 * @property-read list<InvoiceLateFee> $late_fees
 * @property-read string|null $memo
 * @property-read string $merchant_id
 * @property-read ?array<array-key, string> $metadata
 * @property-read ExpandedOrderSummary|null $order
 * @property-read string $order_id
 * @property-read ?string $paid_at
 * @property-read InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObjectPaymentDueNone|InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObjectPaymentDueDate|InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObjectPaymentDuePaymentTerms|\stdClass $payment_due
 * @property-read ?InvoicePaymentTermsSnapshot $payment_terms_snapshot
 * @property-read string|null $placing_checkout_session_id
 * @property-read ?PlatformFeeRule $platform_fee_rule
 * @property-read string|null $po_number
 * @property-read PricingAmounts $pricing_amounts
 * @property-read string|null $recipient_email
 * @property-read string|null $reference
 * @property-read string $refund_status
 * @property-read bool $reminders_paused
 * @property-read ?string $reminders_paused_at
 * @property-read ?Address $remit_to_address
 * @property-read list<InvoiceScheduleEntry> $schedule_entries
 * @property-read string|null $scheduled_issue_at
 * @property-read string|null $service_date
 * @property-read InvoiceSettlementAmounts $settlement_amounts
 * @property-read ?InvoiceSnapshot $snapshot
 * @property-read string $status
 * @property-read string|null $subscription_id
 * @property-read list<string> $supported_actions
 * @property-read ?string $timezone
 * @property-read ?string $uncollectible_at
 * @property-read string $updated_at
 * @property-read int $version
 * @property-read ?string $viewed_at
 * @property-read ?string $voided_at
 * Presence-aware response; omitted optional fields return null. */
final class InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObject extends Model {
    /** @param array{'cc_emails': list<string>, 'closed_at'?: string, 'collection': mixed, 'collection_block_status': string, 'created_at': string, 'currently_due_schedule_entry_id'?: string, 'customer'?: mixed, 'customer_id'?: string, 'delivery_mode'?: string, 'due_date'?: string, 'external_reference_id': string|null, 'footer': string|null, 'idempotency_key'?: string|null, 'invoice_id': string, 'invoice_number'?: string, 'is_overdue': bool, 'issued_at'?: string, 'late_fees': list<mixed>, 'memo': string|null, 'merchant_id': string, 'metadata'?: mixed, 'order'?: mixed, 'order_id': string, 'paid_at'?: string, 'payment_due': mixed, 'payment_terms_snapshot'?: mixed, 'placing_checkout_session_id'?: string|null, 'platform_fee_rule'?: mixed, 'po_number': string|null, 'pricing_amounts': mixed, 'recipient_email': string|null, 'reference': string|null, 'refund_status': string, 'reminders_paused': bool, 'reminders_paused_at'?: string, 'remit_to_address'?: mixed, 'schedule_entries': list<mixed>, 'scheduled_issue_at': string|null, 'service_date': string|null, 'settlement_amounts': mixed, 'snapshot'?: mixed, 'status': string, 'subscription_id': string|null, 'supported_actions': list<string>, 'timezone'?: string, 'uncollectible_at'?: string, 'updated_at': string, 'version': int, 'viewed_at'?: string, 'voided_at'?: string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObject')); }
    /** Additional recipients copied on the invoice email and every reminder. [] (Value): string.
     * @return list<string>
     */
    public function getCcEmails(): array { return $this->get('cc_emails'); }
    public function hasCcEmails(): bool { return $this->has('cc_emails'); }
    /** When the current closed interval began. Cleared when status returns to open or partially_paid. A direct move between closed statuses preserves this timestamp. Format: date-time.
     * @return ?string
     */
    public function getClosedAt(): ?string { return $this->get('closed_at'); }
    public function hasClosedAt(): bool { return $this->has('closed_at'); }
    /** How this invoice is collected, resolved when the draft is written. Send this object back when updating its collection policy. The invoice collection policy resolved at write time. The object can be sent back when updating a draft.
     * @return InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObjectCollectionBuyerInitiated|InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObjectCollectionAutomatic|InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObjectCollectionExternal|\stdClass
     */
    public function getCollection(): InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObjectCollectionBuyerInitiated|InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObjectCollectionAutomatic|InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObjectCollectionExternal|\stdClass { return $this->get('collection'); }
    public function hasCollection(): bool { return $this->has('collection'); }
    /** Whether collection is blocked. While it is inventory_blocked, collection attempts return 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum: "none", "inventory_blocked", "resolved".
     * @return string
     */
    public function getCollectionBlockStatus(): string { return $this->get('collection_block_status'); }
    public function hasCollectionBlockStatus(): bool { return $this->has('collection_block_status'); }
    /** When the invoice was created. Format: date-time.
     * @return string
     */
    public function getCreatedAt(): string { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** The schedule entry that the next online payment applies to. Omitted when there is no schedule or no eligible entry due now.
     * @return ?string
     */
    public function getCurrentlyDueScheduleEntryId(): ?string { return $this->get('currently_due_schedule_entry_id'); }
    public function hasCurrentlyDueScheduleEntryId(): bool { return $this->has('currently_due_schedule_entry_id'); }
    /** Summary of the billed customer. Returned only with expand=customer. Present only when `expand` includes `customer`; `null` when expanded and there is no related customer. anyOf[1] (Value): {@see ExpandedCustomerSummary}. A customer's summary fields, returned in place of a customer ID when the customer is expanded. anyOf[2] (Value): null.
     * @return ExpandedCustomerSummary|null
     */
    public function getCustomer(): ExpandedCustomerSummary|null { return $this->get('customer'); }
    public function hasCustomer(): bool { return $this->has('customer'); }
    /** Customer billed by this invoice. Absent when the invoice has no customer.
     * @return ?string
     */
    public function getCustomerId(): ?string { return $this->get('customer_id'); }
    public function hasCustomerId(): bool { return $this->has('customer_id'); }
    /** How issue delivered the invoice. Value enum: "email", "caller_managed".
     * @return ?string
     */
    public function getDeliveryMode(): ?string { return $this->get('delivery_mode'); }
    public function hasDeliveryMode(): bool { return $this->has('delivery_mode'); }
    /** Calendar due date in YYYY-MM-DD format, interpreted in timezone (UTC when absent). The outstanding balance becomes overdue only after this date ends. Automatic collection runs at the later of issue and the start of this date. With payment terms, issue computes this date from issued_at. Absent when there is no due date. Format: date.
     * @return ?string
     */
    public function getDueDate(): ?string { return $this->get('due_date'); }
    public function hasDueDate(): bool { return $this->has('due_date'); }
    /** Caller-owned identifier for this resource in an external system. Use it as your sync key: it isn't printed on the invoice. `null` when unset. minLength: 1. maxLength: 255.
     * @return string|null
     */
    public function getExternalReferenceId(): string|null { return $this->get('external_reference_id'); }
    public function hasExternalReferenceId(): bool { return $this->has('external_reference_id'); }
    /** Fine print at the bottom of the invoice and PDF. It cannot change after issue. `null` when unset.
     * @return string|null
     */
    public function getFooter(): string|null { return $this->get('footer'); }
    public function hasFooter(): bool { return $this->has('footer'); }
    /** The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me` responses do not include this field.
     * @return string|null
     */
    public function getIdempotencyKey(): string|null { return $this->get('idempotency_key'); }
    public function hasIdempotencyKey(): bool { return $this->has('idempotency_key'); }
    /** Flint invoice ID.
     * @return string
     */
    public function getInvoiceId(): string { return $this->get('invoice_id'); }
    public function hasInvoiceId(): bool { return $this->has('invoice_id'); }
    /** Sequential document number assigned when the invoice is issued. Numbering is per merchant, with test and live mode numbered independently.
     * @return ?string
     */
    public function getInvoiceNumber(): ?string { return $this->get('invoice_number'); }
    public function hasInvoiceNumber(): bool { return $this->has('invoice_number'); }
    /** Whether the invoice is open or partially_paid and past due with a balance remaining. Without schedule_entries, the due_date has ended in timezone (UTC when absent) and outstanding_money is above zero; with them, at least one entry is overdue. Computed when the invoice is read.
     * @return bool
     */
    public function getIsOverdue(): bool { return $this->get('is_overdue'); }
    public function hasIsOverdue(): bool { return $this->has('is_overdue'); }
    /** When the invoice was issued. Absent on a draft. Format: date-time.
     * @return ?string
     */
    public function getIssuedAt(): ?string { return $this->get('issued_at'); }
    public function hasIssuedAt(): bool { return $this->has('issued_at'); }
    /** Late fees assessed on this invoice, each with its paid, waived, written-off, and outstanding amounts. settlement_amounts.late_fee_money is their assessed total minus waivers. [] (Value): {@see InvoiceLateFee}. A charge assessed because an invoice payment is overdue.
     * @return list<InvoiceLateFee>
     */
    public function getLateFees(): array { return $this->get('late_fees'); }
    public function hasLateFees(): bool { return $this->has('late_fees'); }
    /** Message to the customer, printed on the invoice and PDF. It cannot change after issue. `null` when unset.
     * @return string|null
     */
    public function getMemo(): string|null { return $this->get('memo'); }
    public function hasMemo(): bool { return $this->has('memo'); }
    /** Merchant that owns this invoice.
     * @return string
     */
    public function getMerchantId(): string { return $this->get('merchant_id'); }
    public function hasMerchantId(): bool { return $this->has('merchant_id'); }
    /** Caller-owned metadata. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them.
     * @return ?array<array-key, string>
     */
    public function getMetadata(): ?array { return $this->get('metadata'); }
    public function hasMetadata(): bool { return $this->has('metadata'); }
    /** Summary of the backing order. Returned only with expand=order. Present only when `expand` includes `order`; `null` when expanded and there is no related order. anyOf[1] (Value): {@see ExpandedOrderSummary}. An order's summary fields, including status, payment and refund status, and pricing and settlement amounts, returned when the order is expanded. anyOf[2] (Value): null.
     * @return ExpandedOrderSummary|null
     */
    public function getOrder(): ExpandedOrderSummary|null { return $this->get('order'); }
    public function hasOrder(): bool { return $this->has('order'); }
    /** The order this invoice bills. Every invoice has one; quick pay creates it.
     * @return string
     */
    public function getOrderId(): string { return $this->get('order_id'); }
    public function hasOrderId(): bool { return $this->has('order_id'); }
    /** When the invoice most recently became paid. Cleared when status leaves paid and set again on a later paid transition. Format: date-time.
     * @return ?string
     */
    public function getPaidAt(): ?string { return $this->get('paid_at'); }
    public function hasPaidAt(): bool { return $this->has('paid_at'); }
    /** The resolved due-date policy. Send this object back when updating the draft; payment_terms captures the term's current revision again. The invoice due-date policy resolved at write time. The object can be sent back when updating a draft.
     * @return InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObjectPaymentDueNone|InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObjectPaymentDueDate|InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObjectPaymentDuePaymentTerms|\stdClass
     */
    public function getPaymentDue(): InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObjectPaymentDueNone|InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObjectPaymentDueDate|InvoiceCollectionBlockResolvedInstalledMerchantsEventDataObjectPaymentDuePaymentTerms|\stdClass { return $this->get('payment_due'); }
    public function hasPaymentDue(): bool { return $this->has('payment_due'); }
    /** The payment term captured on the draft, with its due date rule and late fee policy. Later changes to the payment term don't affect this invoice. The payment terms saved on an invoice: the term's name, version, due date calculation, and late fee policy.
     * @return ?InvoicePaymentTermsSnapshot
     */
    public function getPaymentTermsSnapshot(): ?InvoicePaymentTermsSnapshot { return $this->get('payment_terms_snapshot'); }
    public function hasPaymentTermsSnapshot(): bool { return $this->has('payment_terms_snapshot'); }
    /** The checkout session whose buyer placed this invoice's order on account. Null when you created the invoice yourself.
     * @return string|null
     */
    public function getPlacingCheckoutSessionId(): string|null { return $this->get('placing_checkout_session_id'); }
    public function hasPlacingCheckoutSessionId(): bool { return $this->has('placing_checkout_session_id'); }
    /** The active rule for payments Flint collects for this invoice. Omitted when no rule is set. The rule that sets the platform fee for each payment.
     * @return ?PlatformFeeRule
     */
    public function getPlatformFeeRule(): ?PlatformFeeRule { return $this->get('platform_fee_rule'); }
    public function hasPlatformFeeRule(): bool { return $this->has('platform_fee_rule'); }
    /** The buyer's purchase order number, printed on the invoice and PDF. It cannot change after issue. `null` when unset.
     * @return string|null
     */
    public function getPoNumber(): string|null { return $this->get('po_number'); }
    public function hasPoNumber(): bool { return $this->has('po_number'); }
    /** The invoice pricing totals, frozen at issue. A draft previews the backing order. total_money excludes late fees, which are in settlement_amounts.late_fee_money. The money totals for an order or invoice: subtotal, discounts, charges, tax, requested tip, and total.
     * @return PricingAmounts
     */
    public function getPricingAmounts(): PricingAmounts { return $this->get('pricing_amounts'); }
    public function hasPricingAmounts(): bool { return $this->has('pricing_amounts'); }
    /** Where Flint emails the invoice and its reminders. Email delivery requires it at issue. `null` when unset.
     * @return string|null
     */
    public function getRecipientEmail(): string|null { return $this->get('recipient_email'); }
    public function hasRecipientEmail(): bool { return $this->has('recipient_email'); }
    /** Your reference for the invoice, printed on the invoice and PDF. The buyer's purchase order number goes in po_number. It cannot change after issue. `null` when unset.
     * @return string|null
     */
    public function getReference(): string|null { return $this->get('reference'); }
    public function hasReference(): bool { return $this->has('reference'); }
    /** How much of the collected money has been refunded. It doesn't change status. Value enum: "none", "partially_refunded", "refunded".
     * @return string
     */
    public function getRefundStatus(): string { return $this->get('refund_status'); }
    public function hasRefundStatus(): bool { return $this->has('refund_status'); }
    /** Whether automatic reminders are paused. Set reminders_paused on PATCH /v1/invoices/{invoice_id} to change it.
     * @return bool
     */
    public function getRemindersPaused(): bool { return $this->get('reminders_paused'); }
    public function hasRemindersPaused(): bool { return $this->has('reminders_paused'); }
    /** When automatic reminders were paused. Absent while reminders are active. Format: date-time.
     * @return ?string
     */
    public function getRemindersPausedAt(): ?string { return $this->get('reminders_paused_at'); }
    public function hasRemindersPausedAt(): bool { return $this->has('reminders_paused_at'); }
    /** Where the buyer sends offline payments, shown on the invoice. Defaults to the invoice settings remit-to address. A postal address. Every address has country. Addresses Flint checked as complete (customer and saved addresses, merchant, location, invoice, order delivery destination, tax identity, fulfillment recipient and pickup addresses) always have line1 and city, and US ones always have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax locations hold only what was provided, such as postal_code and country.
     * @return ?Address
     */
    public function getRemitToAddress(): ?Address { return $this->get('remit_to_address'); }
    public function hasRemitToAddress(): bool { return $this->has('remit_to_address'); }
    /** The payment schedule, in schedule order. Always [] when the invoice has no schedule and is collected in one balance. [] (Value): {@see InvoiceScheduleEntry}. One payment on an invoice's payment schedule, such as a deposit, installment, or balance, with its due time, amounts, and status.
     * @return list<InvoiceScheduleEntry>
     */
    public function getScheduleEntries(): array { return $this->get('schedule_entries'); }
    public function hasScheduleEntries(): bool { return $this->has('schedule_entries'); }
    /** When Flint will issue and deliver this draft. `null` when no issue is scheduled. Cleared when the draft is issued or voided, or when you send null. Format: date-time.
     * @return string|null
     */
    public function getScheduledIssueAt(): string|null { return $this->get('scheduled_issue_at'); }
    public function hasScheduledIssueAt(): bool { return $this->has('scheduled_issue_at'); }
    /** The calendar date of the billed service, in YYYY-MM-DD format. The invoice and PDF print it as written, without timezone conversion. `null` when unset. Format: date.
     * @return string|null
     */
    public function getServiceDate(): string|null { return $this->get('service_date'); }
    public function hasServiceDate(): bool { return $this->has('service_date'); }
    /** Payments, refunds, write-offs, allocated credit notes, late fees, and the remaining invoice balance. The remaining balance equals pricing_amounts.total_money plus late_fee_money, minus paid_money, credited_money, and written_off_money, floored at zero. It is 0 on paid, credited, uncollectible, and voided invoices, and equals the invoice price on a draft. Refunds and card chargebacks don't change it. Lost bank returns reopen the balance. The bill settlement amounts plus credit notes, the amount due now, and late fees. Invoice paid_money includes late-fee payments and excludes reversed payments. Refunds and card chargeback losses do not reopen outstanding_money or reduce paid_money. net_collected_money is paid_money minus refunded_money, never below zero. Money collected, returned, waived, and still owed on a bill.
     * @return InvoiceSettlementAmounts
     */
    public function getSettlementAmounts(): InvoiceSettlementAmounts { return $this->get('settlement_amounts'); }
    public function hasSettlementAmounts(): bool { return $this->has('settlement_amounts'); }
    /** The billing content of the invoice: line items, discounts, charges, tip, and tax. A draft previews the backing order; issue freezes it, and later order changes don't reach an issued invoice. A frozen copy of an issued invoice's content, including line items, charges, discounts, tax identities, and pricing amounts.
     * @return ?InvoiceSnapshot
     */
    public function getSnapshot(): ?InvoiceSnapshot { return $this->get('snapshot'); }
    public function hasSnapshot(): bool { return $this->has('snapshot'); }
    /** Current invoice status. paid and credited close the current balance and can reopen to open or partially_paid after a payment or credit allocation reversal; invoice.reopened reports that change. An uncollectible invoice accepts manual recovery payments and becomes paid when fully recovered; reversals restore the write-off. voided is final. Refunds change refund_status without reopening the balance. An ACH bank return reverses paid_money and reopens the balance. A lost card chargeback leaves paid_money, the balance, and status unchanged; collecting it again requires a new invoice. Value enum: "draft", "open", "partially_paid", "paid", "voided", "uncollectible", "credited".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** The subscription the backing order belongs to, copied when the draft is created and never changed. `null` when the order isn't part of a subscription.
     * @return string|null
     */
    public function getSubscriptionId(): string|null { return $this->get('subscription_id'); }
    public function hasSubscriptionId(): bool { return $this->has('subscription_id'); }
    /** Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of the caller's permissions; each action still requires its route's scope. Always [] when no action is available. [] enum: "collect", "issue", "mark_uncollectible", "void". [] (Value): string.  Value enum: "collect", "issue", "mark_uncollectible", "void".
     * @return list<string>
     */
    public function getSupportedActions(): array { return $this->get('supported_actions'); }
    public function hasSupportedActions(): bool { return $this->has('supported_actions'); }
    /** IANA time zone snapshot for invoice due dates, reminders, and late fee calendar days. Taken from the merchant's timezone when the draft is written, or UTC when unset. Later merchant changes do not alter this invoice's calendar.
     * @return ?string
     */
    public function getTimezone(): ?string { return $this->get('timezone'); }
    public function hasTimezone(): bool { return $this->has('timezone'); }
    /** When the invoice was marked uncollectible. Format: date-time.
     * @return ?string
     */
    public function getUncollectibleAt(): ?string { return $this->get('uncollectible_at'); }
    public function hasUncollectibleAt(): bool { return $this->has('uncollectible_at'); }
    /** When the invoice last changed. Format: date-time.
     * @return string
     */
    public function getUpdatedAt(): string { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
    /** Current invoice version. Send this as expected_version when updating the draft. Format: int64. minimum: 1.
     * @return int
     */
    public function getVersion(): int { return $this->get('version'); }
    public function hasVersion(): bool { return $this->has('version'); }
    /** When the buyer first opened the invoice through its hosted invoice link. Recorded on a best-effort basis. Format: date-time.
     * @return ?string
     */
    public function getViewedAt(): ?string { return $this->get('viewed_at'); }
    public function hasViewedAt(): bool { return $this->has('viewed_at'); }
    /** When the invoice was voided. Format: date-time.
     * @return ?string
     */
    public function getVoidedAt(): ?string { return $this->get('voided_at'); }
    public function hasVoidedAt(): bool { return $this->has('voided_at'); }
}
