<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read OrderPaymentAttemptInput|array<array-key, mixed>|\stdClass $active_payment_attempt
 * @property-read string|null $active_payment_review_id
 * @property-read OrderAuthorizationAmountsInput|array<array-key, mixed>|\stdClass $authorization_amounts
 * @property-read list<OrderGiftCardSelectionInput|array<array-key, mixed>|\stdClass> $available_store_credit
 * @property-read BillingContactInput|array<array-key, mixed>|\stdClass $billing_contact
 * @property-read list<BuyerActionInput|array<array-key, mixed>|\stdClass> $buyer_actions
 * @property-read CheckoutBuyerContactInput|array<array-key, mixed>|\stdClass $buyer_contact
 * @property-read string $buyer_note
 * @property-read list<OrderChargeInput|array<array-key, mixed>|\stdClass> $charges
 * @property-read CheckoutBillingContactInput|array<array-key, mixed>|\stdClass $checkout_billing_contact
 * @property-read list<string> $checkout_session_ids
 * @property-read string|null $client_reference
 * @property-read string|\DateTimeInterface $closed_at
 * @property-read string $closed_reason
 * @property-read string $closed_reason_message
 * @property-read string|\DateTimeInterface $created_at
 * @property-read list<CustomFieldAnswerInput|array<array-key, mixed>|\stdClass> $custom_field_answers
 * @property-read array{'created_at'?: string|\DateTimeInterface, 'customer_id': string, 'email': string|null, 'name': string|null, 'phone': string|null, 'status': string, 'updated_at'?: string|\DateTimeInterface, ...}|object|null $customer
 * @property-read string $customer_id
 * @property-read list<DeferredPromotionInput|array<array-key, mixed>|\stdClass> $deferred_promotions
 * @property-read OrderDeliverySummaryInput|array<array-key, mixed>|\stdClass $delivery
 * @property-read OrderDeliveryDestinationInput|array<array-key, mixed>|\stdClass $delivery_destination
 * @property-read list<OrderDiscountInput|array<array-key, mixed>|\stdClass> $discounts
 * @property-read string $dispute_status
 * @property-read string $external_reference_id
 * @property-read string $fulfillment_status
 * @property-read list<FulfillmentInput|array<array-key, mixed>|\stdClass> $fulfillments
 * @property-read OrderGiftCardEstimateInput|array<array-key, mixed>|\stdClass $gift_card_estimate
 * @property-read list<OrderGiftCardSettlementInput|array<array-key, mixed>|\stdClass> $gift_card_settlements
 * @property-read bool $gift_card_tender_enabled
 * @property-read list<OrderGiftCardSelectionInput|array<array-key, mixed>|\stdClass> $gift_cards
 * @property-read string|null $governing_delivery_selection_id
 * @property-read array{'location_id': string, 'type': string}|object|array{'location_id': string, 'timezone'?: string, 'type': string, 'window_end_at'?: string|\DateTimeInterface, 'window_start_at'?: string|\DateTimeInterface}|object|array{'location_id': string}|object $handover
 * @property-read bool $has_unshipped_quantity
 * @property-read string $internal_note
 * @property-read string $inventory_exception_reason
 * @property-read string $inventory_exception_resolution_message
 * @property-read string $inventory_exception_status
 * @property-read string $inventory_reservation_id
 * @property-read InventoryRoutingSourceInput|array<array-key, mixed>|\stdClass $inventory_routing_source
 * @property-read array{'collection_block_status'?: string, 'created_at'?: string|\DateTimeInterface, 'customer_id'?: string, 'due_date'?: string, 'invoice_id': string, 'invoice_number'?: string, 'is_overdue': bool, 'order_id'?: string, 'pricing_amounts': PricingAmountsInput|array<array-key, mixed>|\stdClass, 'refund_status'?: string, 'settlement_amounts': InvoiceSettlementAmountsInput|array<array-key, mixed>|\stdClass, 'status': string, 'supported_actions': list<string>, 'updated_at'?: string|\DateTimeInterface, ...}|object|null $invoice
 * @property-read string|null $invoice_id
 * @property-read bool $is_on_payment_terms
 * @property-read list<OrderLineItemInput|array<array-key, mixed>|\stdClass> $line_items
 * @property-read array{'can_apply_reward': bool, 'earned_points': int|null, 'estimated_points': int|null, 'loyalty_program_id': string, 'points_name': LoyaltyPointsNameInput|array<array-key, mixed>|\stdClass, ...}|object|null $loyalty
 * @property-read string $merchant_id
 * @property-read MetadataMapInput|array<array-key, mixed>|\stdClass $metadata
 * @property-read string $order_id
 * @property-read string $order_number
 * @property-read string $origin
 * @property-read string|\DateTimeInterface|null $paid_at
 * @property-read PaymentCollectionInput|array<array-key, mixed>|\stdClass $payment_collection
 * @property-read list<string> $payment_intent_ids
 * @property-read list<ExpandedPaymentIntentSummaryInput|array<array-key, mixed>|\stdClass> $payment_intents
 * @property-read string $payment_link_id
 * @property-read string $payment_status
 * @property-read string|null $pending_order_edit_id
 * @property-read string|\DateTimeInterface|null $placed_on_account_at
 * @property-read string|null $prepayment_order_id
 * @property-read PricingAmountsInput|array<array-key, mixed>|\stdClass $pricing_amounts
 * @property-read list<string> $refund_ids
 * @property-read string $refund_status
 * @property-read list<OrderReturnCreditSettlementInput|array<array-key, mixed>|\stdClass> $return_credit_settlements
 * @property-read string $return_resolution_id
 * @property-read array{'dispute_lost_money': array{'amount': string, 'currency': string}|object, 'disputed_money': array{'amount': string, 'currency': string}|object, 'exchange_refundable_money'?: array{'amount': string, 'currency': string}|object, 'net_collected_money': array{'amount': string, 'currency': string, ...}|object, 'overpaid_money': array{'amount': string, 'currency': string}|object, 'pending_refund_money'?: array{'amount': string, 'currency': string}|object, 'released_money': array{'amount': string, 'currency': string}|object, 'remaining_refundable_money'?: array{'amount': string, 'currency': string}|object, 'removed_money': array{'amount': string, 'currency': string}|object, 'settled_tip_money': array{'amount': string, 'currency': string}|object, 'subscription_credit_refundable_money'?: array{'amount': string, 'currency': string}|object, 'outstanding_money': array{'amount': string, 'currency': string}|object, 'paid_money': array{'amount': string, 'currency': string}|object, 'refunded_money': array{'amount': string, 'currency': string}|object, 'written_off_money': array{'amount': string, 'currency': string}|object, 'net_dispute_lost_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, ...}|object $settlement_amounts
 * @property-read SetupCollectionInput|array<array-key, mixed>|\stdClass $setup_collection
 * @property-read string $shop_id
 * @property-read string $status
 * @property-read array{'billing_anchor_day': int, 'cancel_at_period_end': bool, 'created_at'?: string|\DateTimeInterface, 'current_period_end_at'?: string|\DateTimeInterface, 'current_period_start_at'?: string|\DateTimeInterface, 'customer_id': string, 'next_billing_at'?: string|\DateTimeInterface, 'status': string, 'subscription_id': string, 'subscription_plan_id': string, 'supported_actions'?: list<string>, 'terms_type': string, 'updated_at'?: string|\DateTimeInterface, ...}|object|null $subscription
 * @property-read int $subscription_cycle
 * @property-read string|\DateTimeInterface $subscription_delivery_changed_at
 * @property-read int|null $subscription_delivery_number
 * @property-read string $subscription_id
 * @property-read array{'billing_interval': string, 'billing_interval_count': int, 'billing_interval_options'?: list<SubscriptionIntervalOptionInput|array<array-key, mixed>|\stdClass>, 'created_at'?: string|\DateTimeInterface, 'currency': string, 'description'?: string, 'line_items'?: list<SubscriptionPlanLineItemInput|array<array-key, mixed>|\stdClass>, 'name': string, 'setup_fee_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'status': string, 'subscription_plan_id': string, 'trial_period_days'?: int, 'updated_at'?: string|\DateTimeInterface, ...}|object|null $subscription_plan
 * @property-read string $subscription_plan_id
 * @property-read list<string> $supported_actions
 * @property-read OrderTaxInput|array<array-key, mixed>|\stdClass $tax
 * @property-read TicketedEventInput|array<array-key, mixed>|\stdClass $ticketed_event
 * @property-read list<TipInput|array<array-key, mixed>|\stdClass> $tips
 * @property-read string|\DateTimeInterface $updated_at
 * @property-read int $version
 * Presence-aware input; omitted fields throw when accessed. */
final class OrderReadInput extends Model {
    /** @param array{'active_payment_attempt'?: OrderPaymentAttemptInput|array<array-key, mixed>|\stdClass, 'active_payment_review_id'?: string|null, 'authorization_amounts'?: OrderAuthorizationAmountsInput|array<array-key, mixed>|\stdClass, 'available_store_credit'?: list<OrderGiftCardSelectionInput|array<array-key, mixed>|\stdClass>, 'billing_contact'?: BillingContactInput|array<array-key, mixed>|\stdClass, 'buyer_actions'?: list<BuyerActionInput|array<array-key, mixed>|\stdClass>, 'buyer_contact'?: CheckoutBuyerContactInput|array<array-key, mixed>|\stdClass, 'buyer_note'?: string, 'charges': list<OrderChargeInput|array<array-key, mixed>|\stdClass>, 'checkout_billing_contact'?: CheckoutBillingContactInput|array<array-key, mixed>|\stdClass, 'checkout_session_ids': list<string>, 'client_reference'?: string|null, 'closed_at'?: string|\DateTimeInterface, 'closed_reason'?: string, 'closed_reason_message'?: string, 'created_at': string|\DateTimeInterface, 'custom_field_answers'?: list<CustomFieldAnswerInput|array<array-key, mixed>|\stdClass>, 'customer'?: array{'created_at'?: string|\DateTimeInterface, 'customer_id': string, 'email': string|null, 'name': string|null, 'phone': string|null, 'status': string, 'updated_at'?: string|\DateTimeInterface, ...}|object|null, 'customer_id'?: string, 'deferred_promotions': list<DeferredPromotionInput|array<array-key, mixed>|\stdClass>, 'delivery'?: OrderDeliverySummaryInput|array<array-key, mixed>|\stdClass, 'delivery_destination'?: OrderDeliveryDestinationInput|array<array-key, mixed>|\stdClass, 'discounts': list<OrderDiscountInput|array<array-key, mixed>|\stdClass>, 'dispute_status'?: string, 'external_reference_id'?: string, 'fulfillment_status'?: string, 'fulfillments': list<FulfillmentInput|array<array-key, mixed>|\stdClass>, 'gift_card_estimate'?: OrderGiftCardEstimateInput|array<array-key, mixed>|\stdClass, 'gift_card_settlements': list<OrderGiftCardSettlementInput|array<array-key, mixed>|\stdClass>, 'gift_card_tender_enabled': bool, 'gift_cards': list<OrderGiftCardSelectionInput|array<array-key, mixed>|\stdClass>, 'governing_delivery_selection_id': string|null, 'handover'?: array{'location_id': string, 'type': string}|object|array{'location_id': string, 'timezone'?: string, 'type': string, 'window_end_at'?: string|\DateTimeInterface, 'window_start_at'?: string|\DateTimeInterface}|object|array{'location_id': string}|object, 'has_unshipped_quantity'?: bool, 'internal_note'?: string, 'inventory_exception_reason'?: string, 'inventory_exception_resolution_message'?: string, 'inventory_exception_status'?: string, 'inventory_reservation_id'?: string, 'inventory_routing_source'?: InventoryRoutingSourceInput|array<array-key, mixed>|\stdClass, 'invoice'?: array{'collection_block_status'?: string, 'created_at'?: string|\DateTimeInterface, 'customer_id'?: string, 'due_date'?: string, 'invoice_id': string, 'invoice_number'?: string, 'is_overdue': bool, 'order_id'?: string, 'pricing_amounts': PricingAmountsInput|array<array-key, mixed>|\stdClass, 'refund_status'?: string, 'settlement_amounts': InvoiceSettlementAmountsInput|array<array-key, mixed>|\stdClass, 'status': string, 'supported_actions': list<string>, 'updated_at'?: string|\DateTimeInterface, ...}|object|null, 'invoice_id': string|null, 'is_on_payment_terms': bool, 'line_items': list<OrderLineItemInput|array<array-key, mixed>|\stdClass>, 'loyalty'?: array{'can_apply_reward': bool, 'earned_points': int|null, 'estimated_points': int|null, 'loyalty_program_id': string, 'points_name': LoyaltyPointsNameInput|array<array-key, mixed>|\stdClass, ...}|object|null, 'merchant_id': string, 'metadata'?: MetadataMapInput|array<array-key, mixed>|\stdClass, 'order_id': string, 'order_number'?: string, 'origin'?: string, 'paid_at': string|\DateTimeInterface|null, 'payment_collection'?: PaymentCollectionInput|array<array-key, mixed>|\stdClass, 'payment_intent_ids': list<string>, 'payment_intents'?: list<ExpandedPaymentIntentSummaryInput|array<array-key, mixed>|\stdClass>, 'payment_link_id'?: string, 'payment_status': string, 'pending_order_edit_id'?: string|null, 'placed_on_account_at'?: string|\DateTimeInterface|null, 'prepayment_order_id': string|null, 'pricing_amounts': PricingAmountsInput|array<array-key, mixed>|\stdClass, 'refund_ids': list<string>, 'refund_status': string, 'return_credit_settlements': list<OrderReturnCreditSettlementInput|array<array-key, mixed>|\stdClass>, 'return_resolution_id'?: string, 'settlement_amounts': array{'dispute_lost_money': array{'amount': string, 'currency': string}|object, 'disputed_money': array{'amount': string, 'currency': string}|object, 'exchange_refundable_money'?: array{'amount': string, 'currency': string}|object, 'net_collected_money': array{'amount': string, 'currency': string, ...}|object, 'overpaid_money': array{'amount': string, 'currency': string}|object, 'pending_refund_money'?: array{'amount': string, 'currency': string}|object, 'released_money': array{'amount': string, 'currency': string}|object, 'remaining_refundable_money'?: array{'amount': string, 'currency': string}|object, 'removed_money': array{'amount': string, 'currency': string}|object, 'settled_tip_money': array{'amount': string, 'currency': string}|object, 'subscription_credit_refundable_money'?: array{'amount': string, 'currency': string}|object, 'outstanding_money': array{'amount': string, 'currency': string}|object, 'paid_money': array{'amount': string, 'currency': string}|object, 'refunded_money': array{'amount': string, 'currency': string}|object, 'written_off_money': array{'amount': string, 'currency': string}|object, 'net_dispute_lost_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, ...}|object, 'setup_collection'?: SetupCollectionInput|array<array-key, mixed>|\stdClass, 'shop_id'?: string, 'status': string, 'subscription'?: array{'billing_anchor_day': int, 'cancel_at_period_end': bool, 'created_at'?: string|\DateTimeInterface, 'current_period_end_at'?: string|\DateTimeInterface, 'current_period_start_at'?: string|\DateTimeInterface, 'customer_id': string, 'next_billing_at'?: string|\DateTimeInterface, 'status': string, 'subscription_id': string, 'subscription_plan_id': string, 'supported_actions'?: list<string>, 'terms_type': string, 'updated_at'?: string|\DateTimeInterface, ...}|object|null, 'subscription_cycle'?: int, 'subscription_delivery_changed_at'?: string|\DateTimeInterface, 'subscription_delivery_number': int|null, 'subscription_id'?: string, 'subscription_plan'?: array{'billing_interval': string, 'billing_interval_count': int, 'billing_interval_options'?: list<SubscriptionIntervalOptionInput|array<array-key, mixed>|\stdClass>, 'created_at'?: string|\DateTimeInterface, 'currency': string, 'description'?: string, 'line_items'?: list<SubscriptionPlanLineItemInput|array<array-key, mixed>|\stdClass>, 'name': string, 'setup_fee_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'status': string, 'subscription_plan_id': string, 'trial_period_days'?: int, 'updated_at'?: string|\DateTimeInterface, ...}|object|null, 'subscription_plan_id'?: string, 'supported_actions'?: list<string>, 'tax': OrderTaxInput|array<array-key, mixed>|\stdClass, 'ticketed_event'?: TicketedEventInput|array<array-key, mixed>|\stdClass, 'tips': list<TipInput|array<array-key, mixed>|\stdClass>, 'updated_at': string|\DateTimeInterface, 'version': int, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('OrderReadInput')); }
    /** The payment attempt currently collecting this order. Omitted when no attempt is active or its collection surface belongs to another caller. An attempt to pay an order.
     * @return OrderPaymentAttemptInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When active_payment_attempt is omitted; use hasActivePaymentAttempt() or valueOrDefault().
     */
    public function getActivePaymentAttempt(): mixed { return $this->get('active_payment_attempt'); }
    public function hasActivePaymentAttempt(): bool { return $this->has('active_payment_attempt'); }
    /** The earliest open or resolving payment review on this order's counted payments. `null` when no review is open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present with merchant credentials. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
     * @return string|null
     * @throws SdkError When active_payment_review_id is omitted; use hasActivePaymentReviewId() or valueOrDefault().
     */
    public function getActivePaymentReviewId(): string|null { return $this->get('active_payment_review_id'); }
    public function hasActivePaymentReviewId(): bool { return $this->has('active_payment_review_id'); }
    /** The amounts authorized and still capturable on the order's payments. The amounts authorized and still capturable on an order's payments, with the authorization expiry.
     * @return OrderAuthorizationAmountsInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When authorization_amounts is omitted; use hasAuthorizationAmounts() or valueOrDefault().
     */
    public function getAuthorizationAmounts(): mixed { return $this->get('authorization_amounts'); }
    public function hasAuthorizationAmounts(): bool { return $this->has('authorization_amounts'); }
    /** Spendable cards linked to the customer authorized to use store credit in this checkout. Available with the headless checkout token for a merchant-named customer or a credential issued by checkout email confirmation. Omitted when no credit is available. [] (Value): {@see OrderGiftCardSelectionInput}. A gift card available to pay an order, with its available balance and the last four characters of its code.
     * @return list<OrderGiftCardSelectionInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When available_store_credit is omitted; use hasAvailableStoreCredit() or valueOrDefault().
     */
    public function getAvailableStoreCredit(): array { return $this->get('available_store_credit'); }
    public function hasAvailableStoreCredit(): bool { return $this->has('available_store_credit'); }
    /** Read the order after payment settles for billing details supplied by its Checkout or embedded payment credential. Omitted for buyer credentials and when no billing details were recorded. Billing details from the payment credential in Checkout or an embedded order payment.
     * @return BillingContactInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When billing_contact is omitted; use hasBillingContact() or valueOrDefault().
     */
    public function getBillingContact(): mixed { return $this->get('billing_contact'); }
    public function hasBillingContact(): bool { return $this->has('billing_contact'); }
    /** What the buyer can do with the order, in this order: start_return, then resend_receipt. A buyer's read through a customer session on /v1/me, a checkout credential on GET /v1/orders/{order_id}, or Flint's buyer account lists both every time. Merchant order responses omit this field. A list of orders leaves start_return out, since only a read of one order checks return eligibility. start_return is due when the last open return window ends. Example: []. [] (Value): {@see BuyerActionInput}. One thing a buyer can do with an order, subscription, invoice or return they read through /v1/me. Show the actions with is_required as what needs the buyer's attention, and the first available action as the primary action on the resource's page in your account.
     * @return list<BuyerActionInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When buyer_actions is omitted; use hasBuyerActions() or valueOrDefault().
     */
    public function getBuyerActions(): array { return $this->get('buyer_actions'); }
    public function hasBuyerActions(): bool { return $this->has('buyer_actions'); }
    /** Email and phone saved when payment started, from the pay request or checkout session. After payment, Flint can fill an empty phone field on the linked customer and can also fill an empty email field for checkout sessions. Buyer contact supplied with payment or saved during checkout.
     * @return CheckoutBuyerContactInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When buyer_contact is omitted; use hasBuyerContact() or valueOrDefault().
     */
    public function getBuyerContact(): mixed { return $this->get('buyer_contact'); }
    public function hasBuyerContact(): bool { return $this->has('buyer_contact'); }
    /** A note to the buyer.
     * @return string
     * @throws SdkError When buyer_note is omitted; use hasBuyerNote() or valueOrDefault().
     */
    public function getBuyerNote(): string { return $this->get('buyer_note'); }
    public function hasBuyerNote(): bool { return $this->has('buyer_note'); }
    /** Charges added to the order, such as delivery or service fees, each with its applied amount, tax, and refunded amount. [] (Value): {@see OrderChargeInput}. An additional charge applied to an order.
     * @return list<OrderChargeInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When charges is omitted; use hasCharges() or valueOrDefault().
     */
    public function getCharges(): array { return $this->get('charges'); }
    public function hasCharges(): bool { return $this->has('charges'); }
    /** Read the order after payment settles for billing details supplied by its Checkout or embedded payment credential. Omitted for buyer credentials and when no billing details were recorded. Billing details from the payment credential in Checkout or an embedded order payment.
     * @return CheckoutBillingContactInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When checkout_billing_contact is omitted; use hasCheckoutBillingContact() or valueOrDefault().
     */
    public function getCheckoutBillingContact(): mixed { return $this->get('checkout_billing_contact'); }
    public function hasCheckoutBillingContact(): bool { return $this->has('checkout_billing_contact'); }
    /** IDs of the checkout sessions opened for this order. [] (Value): string. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
     * @return list<string>
     * @throws SdkError When checkout_session_ids is omitted; use hasCheckoutSessionIds() or valueOrDefault().
     */
    public function getCheckoutSessionIds(): array { return $this->get('checkout_session_ids'); }
    public function hasCheckoutSessionIds(): bool { return $this->has('checkout_session_ids'); }
    /** Your server sets this reference when it creates the checkout session or order. For checkout started from a payment link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and verify it before using it to identify the buyer. `null` when no reference was set. Available only to merchant credentials and in webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
     * @return string|null
     * @throws SdkError When client_reference is omitted; use hasClientReference() or valueOrDefault().
     */
    public function getClientReference(): string|null { return $this->get('client_reference'); }
    public function hasClientReference(): bool { return $this->has('client_reference'); }
    /** When the order last closed. Present exactly when status is closed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When closed_at is omitted; use hasClosedAt() or valueOrDefault().
     */
    public function getClosedAt(): string|\DateTimeInterface { return $this->get('closed_at'); }
    public function hasClosedAt(): bool { return $this->has('closed_at'); }
    /** Why the order closed. Present exactly when status is closed. Flint returns other for an unrecognized reason and may add new values. Value enum: "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off", "superseded", "return_resolution_canceled", "other".
     * @return string
     * @throws SdkError When closed_reason is omitted; use hasClosedReason() or valueOrDefault().
     */
    public function getClosedReason(): string { return $this->get('closed_reason'); }
    public function hasClosedReason(): bool { return $this->has('closed_reason'); }
    /** The caller note supplied when closing the order. System closures leave it absent. It is not shown to the buyer.
     * @return string
     * @throws SdkError When closed_reason_message is omitted; use hasClosedReasonMessage() or valueOrDefault().
     */
    public function getClosedReasonMessage(): string { return $this->get('closed_reason_message'); }
    public function hasClosedReasonMessage(): bool { return $this->has('closed_reason_message'); }
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When created_at is omitted; use hasCreatedAt() or valueOrDefault().
     */
    public function getCreatedAt(): string|\DateTimeInterface { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** The buyer’s answers in question order. Flint records payment link answers when the link is resolved and session-defined answers when payment starts. Each answer keeps the field’s key, label, and type from that moment. Session-defined checkboxes appear even when unchecked. Older payment link orders can instead have answers in metadata as custom_field_<key>. Deleting the customer removes the answers. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. maxItems: 20. [] (Value): {@see CustomFieldAnswerInput}. One answer to a checkout session or payment link question. `custom_field_type` determines the type of `value`.
     * @return list<CustomFieldAnswerInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When custom_field_answers is omitted; use hasCustomFieldAnswers() or valueOrDefault().
     */
    public function getCustomFieldAnswers(): array { return $this->get('custom_field_answers'); }
    public function hasCustomFieldAnswers(): bool { return $this->has('custom_field_answers'); }
    /** Customer summary included when `expand` names `customer`; `null` when expanded and no customer is linked. Present only when `expand` includes `customer`; `null` when expanded and there is no related customer. anyOf[1] (Value): {@see ExpandedCustomerSummaryInput}. A customer's summary fields, returned in place of a customer ID when the customer is expanded. anyOf[2] (Value): null.
     * @return array{'created_at'?: string|\DateTimeInterface, 'customer_id': string, 'email': string|null, 'name': string|null, 'phone': string|null, 'status': string, 'updated_at'?: string|\DateTimeInterface, ...}|object|null
     * @throws SdkError When customer is omitted; use hasCustomer() or valueOrDefault().
     */
    public function getCustomer(): mixed { return $this->get('customer'); }
    public function hasCustomer(): bool { return $this->has('customer'); }
    /** ID of the customer this order belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * @return string
     * @throws SdkError When customer_id is omitted; use hasCustomerId() or valueOrDefault().
     */
    public function getCustomerId(): string { return $this->get('customer_id'); }
    public function hasCustomerId(): bool { return $this->has('customer_id'); }
    /** Promotions accepted at subscription signup. They attach when the subscription is provisioned and first discount its first charged cycle. They do not discount this order and are separate from discounts and order totals. Always present; empty when no promotions are deferred. [] (Value): {@see DeferredPromotionInput}. A promotion accepted at subscription signup for the subscription's first charged cycle. It does not discount the signup order.
     * @return list<DeferredPromotionInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When deferred_promotions is omitted; use hasDeferredPromotions() or valueOrDefault().
     */
    public function getDeferredPromotions(): array { return $this->get('deferred_promotions'); }
    public function hasDeferredPromotions(): bool { return $this->has('deferred_promotions'); }
    /** Method, type and recipient of governing_delivery_selection_id. The address remains in delivery_destination. Omitted when no shipment or local-delivery selection governs the order. Method, type and recipient of governing_delivery_selection_id. delivery_destination contains the resolved address. These values describe the same selection.
     * @return OrderDeliverySummaryInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When delivery is omitted; use hasDelivery() or valueOrDefault().
     */
    public function getDelivery(): mixed { return $this->get('delivery'); }
    public function hasDelivery(): bool { return $this->has('delivery'); }
    /** The shipment or local-delivery destination committed for this order. Payment freezes this value; fulfillment recipient changes do not replace it. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. Where an order is delivered: the address, the recipient, and where the destination came from.
     * @return OrderDeliveryDestinationInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When delivery_destination is omitted; use hasDeliveryDestination() or valueOrDefault().
     */
    public function getDeliveryDestination(): mixed { return $this->get('delivery_destination'); }
    public function hasDeliveryDestination(): bool { return $this->has('delivery_destination'); }
    /** Discounts applied to the order, each with its amount, status, and the line items and charges it covers. [] (Value): {@see OrderDiscountInput}. A discount applied to an order, with its amount, status, and the line items and charges it covers. It comes from a manual discount or a promotion.
     * @return list<OrderDiscountInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When discounts is omitted; use hasDiscounts() or valueOrDefault().
     */
    public function getDiscounts(): array { return $this->get('discounts'); }
    public function hasDiscounts(): bool { return $this->has('discounts'); }
    /** Aggregate dispute state across the order's counted payment intents, excluding payment_returned. Always returned to merchant credentials and omitted from buyer reads. Open states take precedence in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always present with merchant credentials. Value enum: "none", "inquiry_needs_response", "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won", "lost", "prevented", "other".
     * @return string
     * @throws SdkError When dispute_status is omitted; use hasDisputeStatus() or valueOrDefault().
     */
    public function getDisputeStatus(): string { return $this->get('dispute_status'); }
    public function hasDisputeStatus(): bool { return $this->has('dispute_status'); }
    /** Caller-owned identifier for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * @return string
     * @throws SdkError When external_reference_id is omitted; use hasExternalReferenceId() or valueOrDefault().
     */
    public function getExternalReferenceId(): string { return $this->get('external_reference_id'); }
    public function hasExternalReferenceId(): bool { return $this->has('external_reference_id'); }
    /** Aggregate progress across the order's fulfillment quantities. Units refunded before handoff are no longer required. Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled", "not_applicable", "closed".
     * @return string
     * @throws SdkError When fulfillment_status is omitted; use hasFulfillmentStatus() or valueOrDefault().
     */
    public function getFulfillmentStatus(): string { return $this->get('fulfillment_status'); }
    public function hasFulfillmentStatus(): bool { return $this->has('fulfillment_status'); }
    /** Fulfillments created for the order, each covering a set of its line items. [] (Value): {@see FulfillmentInput}. Work required to deliver an order's items.
     * @return list<FulfillmentInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When fulfillments is omitted; use hasFulfillments() or valueOrDefault().
     */
    public function getFulfillments(): array { return $this->get('fulfillments'); }
    public function hasFulfillments(): bool { return $this->has('fulfillments'); }
    /** An estimate of how the order balance splits between gift cards and the payment processor. An estimate of how an order total splits between gift cards and the payment processor, and whether gift cards can pay it.
     * @return OrderGiftCardEstimateInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When gift_card_estimate is omitted; use hasGiftCardEstimate() or valueOrDefault().
     */
    public function getGiftCardEstimate(): mixed { return $this->get('gift_card_estimate'); }
    public function hasGiftCardEstimate(): bool { return $this->has('gift_card_estimate'); }
    /** The gift card redemptions applied to the order's payments. [] (Value): {@see OrderGiftCardSettlementInput}. A gift card redemption applied to an order payment, with the amount, tip, and gift card.
     * @return list<OrderGiftCardSettlementInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When gift_card_settlements is omitted; use hasGiftCardSettlements() or valueOrDefault().
     */
    public function getGiftCardSettlements(): array { return $this->get('gift_card_settlements'); }
    public function hasGiftCardSettlements(): bool { return $this->has('gift_card_settlements'); }
    /** Whether gift cards can pay for this order now. Gift cards pay only USD orders that still accept changes, are not subscription purchases, and whose merchant has at least one gift card that is not closed in this environment. Gift cards cannot fund gift card purchases; this is false when those purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent but open card still counts.
     * @return bool
     * @throws SdkError When gift_card_tender_enabled is omitted; use hasGiftCardTenderEnabled() or valueOrDefault().
     */
    public function getGiftCardTenderEnabled(): bool { return $this->get('gift_card_tender_enabled'); }
    public function hasGiftCardTenderEnabled(): bool { return $this->has('gift_card_tender_enabled'); }
    /** Gift cards available to pay the order, with each card's available balance. [] (Value): {@see OrderGiftCardSelectionInput}. A gift card available to pay an order, with its available balance and the last four characters of its code.
     * @return list<OrderGiftCardSelectionInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When gift_cards is omitted; use hasGiftCards() or valueOrDefault().
     */
    public function getGiftCards(): array { return $this->get('gift_cards'); }
    public function hasGiftCards(): bool { return $this->has('gift_cards'); }
    /** ID of the delivery selection that governs this order, including pickup choices without a delivery destination: the checkout's provisional selection before payment, and the selection a payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order. While set, change the destination through the delivery selection. Example: "dsel_01KEZF7C00QC35XBXVXQSCEB2D".
     * @return string|null
     * @throws SdkError When governing_delivery_selection_id is omitted; use hasGoverningDeliverySelectionId() or valueOrDefault().
     */
    public function getGoverningDeliverySelectionId(): string|null { return $this->get('governing_delivery_selection_id'); }
    public function hasGoverningDeliverySelectionId(): bool { return $this->has('governing_delivery_selection_id'); }
    /** How the buyer receives goods at a location in place of a delivery selection. Payment records a completed carry-out or creates an open pickup. Absent without a handover. anyOf[1] (Value): {@see OrderHandoverInput}. How the buyer receives goods at a location in place of a delivery selection. anyOf[2] (Value): object. anyOf[2].location_id (Required): string. Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     * @return array{'location_id': string, 'type': string}|object|array{'location_id': string, 'timezone'?: string, 'type': string, 'window_end_at'?: string|\DateTimeInterface, 'window_start_at'?: string|\DateTimeInterface}|object|array{'location_id': string}|object
     * @throws SdkError When handover is omitted; use hasHandover() or valueOrDefault().
     */
    public function getHandover(): mixed { return $this->get('handover'); }
    public function hasHandover(): bool { return $this->has('handover'); }
    /** Whether any quantity is still waiting for handoff. True when fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over. Failed and no-show fulfillments count only through quantity they release. This field is computed at read time and is independent of payment status.
     * @return bool
     * @throws SdkError When has_unshipped_quantity is omitted; use hasHasUnshippedQuantity() or valueOrDefault().
     */
    public function getHasUnshippedQuantity(): bool { return $this->get('has_unshipped_quantity'); }
    public function hasHasUnshippedQuantity(): bool { return $this->has('has_unshipped_quantity'); }
    /** A note for your team. Buyer reads leave it out.
     * @return string
     * @throws SdkError When internal_note is omitted; use hasInternalNote() or valueOrDefault().
     */
    public function getInternalNote(): string { return $this->get('internal_note'); }
    public function hasInternalNote(): bool { return $this->has('internal_note'); }
    /** Why inventory could not be committed after payment. The cause remains after resolution. Omitted when no reason was recorded. Unrecognized reasons are returned as other; new values may be added. Value enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required", "auto_refund_failed", "policy_resolution_failed", "other".
     * @return string
     * @throws SdkError When inventory_exception_reason is omitted; use hasInventoryExceptionReason() or valueOrDefault().
     */
    public function getInventoryExceptionReason(): string { return $this->get('inventory_exception_reason'); }
    public function hasInventoryExceptionReason(): bool { return $this->has('inventory_exception_reason'); }
    /** The merchant note supplied when resolving the inventory exception. It is not shown to the buyer.
     * @return string
     * @throws SdkError When inventory_exception_resolution_message is omitted; use hasInventoryExceptionResolutionMessage() or valueOrDefault().
     */
    public function getInventoryExceptionResolutionMessage(): string { return $this->get('inventory_exception_resolution_message'); }
    public function hasInventoryExceptionResolutionMessage(): bool { return $this->has('inventory_exception_resolution_message'); }
    /** Whether an inventory problem after payment needs attention. Value enum: "paid_inventory_failed", "resolved".
     * @return string
     * @throws SdkError When inventory_exception_status is omitted; use hasInventoryExceptionStatus() or valueOrDefault().
     */
    public function getInventoryExceptionStatus(): string { return $this->get('inventory_exception_status'); }
    public function hasInventoryExceptionStatus(): bool { return $this->has('inventory_exception_status'); }
    /** The reservation holding stock for this order, when one exists. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * @return string
     * @throws SdkError When inventory_reservation_id is omitted; use hasInventoryReservationId() or valueOrDefault().
     */
    public function getInventoryReservationId(): string { return $this->get('inventory_reservation_id'); }
    public function hasInventoryReservationId(): bool { return $this->has('inventory_reservation_id'); }
    /** Where this order's tracked demand is routed. Required before an order containing tracked variants can hold stock. Where an order, payment link, or reservation routes inventory from: a fixed Location, an inventory allocation policy, or one policy revision.
     * @return InventoryRoutingSourceInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When inventory_routing_source is omitted; use hasInventoryRoutingSource() or valueOrDefault().
     */
    public function getInventoryRoutingSource(): mixed { return $this->get('inventory_routing_source'); }
    public function hasInventoryRoutingSource(): bool { return $this->has('inventory_routing_source'); }
    /** Present only when `expand` includes `invoice`; `null` when expanded and there is no related invoice. anyOf[1] (Value): {@see ExpandedInvoiceSummaryInput}. An invoice's summary fields, including status, due date, and paid, outstanding, and refunded amounts, returned when the invoice is expanded. anyOf[2] (Value): null.
     * @return array{'collection_block_status'?: string, 'created_at'?: string|\DateTimeInterface, 'customer_id'?: string, 'due_date'?: string, 'invoice_id': string, 'invoice_number'?: string, 'is_overdue': bool, 'order_id'?: string, 'pricing_amounts': PricingAmountsInput|array<array-key, mixed>|\stdClass, 'refund_status'?: string, 'settlement_amounts': InvoiceSettlementAmountsInput|array<array-key, mixed>|\stdClass, 'status': string, 'supported_actions': list<string>, 'updated_at'?: string|\DateTimeInterface, ...}|object|null
     * @throws SdkError When invoice is omitted; use hasInvoice() or valueOrDefault().
     */
    public function getInvoice(): mixed { return $this->get('invoice'); }
    public function hasInvoice(): bool { return $this->has('invoice'); }
    /** The invoice associated with this order. Null when the order has no linked invoice. A replacement invoice updates this ID. Voiding an invoice preserves the link except when a subscription renewal resumes payment on its order after stock becomes available. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     * @return string|null
     * @throws SdkError When invoice_id is omitted; use hasInvoiceId() or valueOrDefault().
     */
    public function getInvoiceId(): string|null { return $this->get('invoice_id'); }
    public function hasInvoiceId(): bool { return $this->has('invoice_id'); }
    /** Whether the order is on payment terms: its invoice is issued, has a balance, and was due after the day it was issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so it changes without advancing the order's `version`. `false` for an order with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or written off.
     * @return bool
     * @throws SdkError When is_on_payment_terms is omitted; use hasIsOnPaymentTerms() or valueOrDefault().
     */
    public function getIsOnPaymentTerms(): bool { return $this->get('is_on_payment_terms'); }
    public function hasIsOnPaymentTerms(): bool { return $this->has('is_on_payment_terms'); }
    /** Items the order sells, each with its pricing, tax, and fulfillment quantities. [] (Value): {@see OrderLineItemInput}. An item purchased in an order.
     * @return list<OrderLineItemInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When line_items is omitted; use hasLineItems() or valueOrDefault().
     */
    public function getLineItems(): array { return $this->get('line_items'); }
    public function hasLineItems(): bool { return $this->has('line_items'); }
    /** Loyalty for an active program or a recorded earning decision. Null when there is neither an active program nor a recorded decision, or when loyalty data is temporarily unavailable. Points can change without advancing the order version. Order webhooks omit this field. Read the order for current points, or use loyalty_transaction.created and loyalty_account.updated to follow postings. anyOf[1] (Value): {@see OrderLoyaltyInput}. Loyalty points earned or estimated for this order. Example: {"can_apply_reward":true,"earned_points":null,"estimated_points":42,"loyalty_program_id":"lyp_01KEZF7C0083JRQXG1X4BTTXX3","points_name":{"plural":"beans","singular":"bean"}}. anyOf[2] (Value): null.
     * @return array{'can_apply_reward': bool, 'earned_points': int|null, 'estimated_points': int|null, 'loyalty_program_id': string, 'points_name': LoyaltyPointsNameInput|array<array-key, mixed>|\stdClass, ...}|object|null
     * @throws SdkError When loyalty is omitted; use hasLoyalty() or valueOrDefault().
     */
    public function getLoyalty(): mixed { return $this->get('loyalty'); }
    public function hasLoyalty(): bool { return $this->has('loyalty'); }
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * @return string
     * @throws SdkError When merchant_id is omitted; use hasMerchantId() or valueOrDefault().
     */
    public function getMerchantId(): string { return $this->get('merchant_id'); }
    public function hasMerchantId(): bool { return $this->has('merchant_id'); }
    /** Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them.
     * @return MetadataMapInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When metadata is omitted; use hasMetadata() or valueOrDefault().
     */
    public function getMetadata(): mixed { return $this->get('metadata'); }
    public function hasMetadata(): bool { return $this->has('metadata'); }
    /** Unique identifier for this order, prefixed `ord_`. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * @return string
     * @throws SdkError When order_id is omitted; use hasOrderId() or valueOrDefault().
     */
    public function getOrderId(): string { return $this->get('order_id'); }
    public function hasOrderId(): bool { return $this->has('order_id'); }
    /** Human-readable order number for receipts and merchant reference.
     * @return string
     * @throws SdkError When order_number is omitted; use hasOrderNumber() or valueOrDefault().
     */
    public function getOrderNumber(): string { return $this->get('order_number'); }
    public function hasOrderNumber(): bool { return $this->has('order_number'); }
    /** How the order was created. invoice means a Quick Pay invoice created the order; attaching an invoice to an existing order preserves its origin. Value enum: "virtual_terminal", "payment_link", "shop", "checkout", "api", "subscription", "invoice".
     * @return string
     * @throws SdkError When origin is omitted; use hasOrigin() or valueOrDefault().
     */
    public function getOrigin(): string { return $this->get('origin'); }
    public function hasOrigin(): bool { return $this->has('origin'); }
    /** When the current paid state began, including a final capture that releases the remaining balance. A reversal that reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an order whose balance was written off without being paid. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface|null
     * @throws SdkError When paid_at is omitted; use hasPaidAt() or valueOrDefault().
     */
    public function getPaidAt(): string|\DateTimeInterface|null { return $this->get('paid_at'); }
    public function hasPaidAt(): bool { return $this->has('paid_at'); }
    /** Payment options and collection instructions for the order's outstanding balance. Omitted when collection is unavailable to this caller. Client-side details for collecting payment from the buyer, such as the Stripe settings to initialize Stripe.js.
     * @return PaymentCollectionInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When payment_collection is omitted; use hasPaymentCollection() or valueOrDefault().
     */
    public function getPaymentCollection(): mixed { return $this->get('payment_collection'); }
    public function hasPaymentCollection(): bool { return $this->has('payment_collection'); }
    /** IDs of the payment intents created to collect this order. [] (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * @return list<string>
     * @throws SdkError When payment_intent_ids is omitted; use hasPaymentIntentIds() or valueOrDefault().
     */
    public function getPaymentIntentIds(): array { return $this->get('payment_intent_ids'); }
    public function hasPaymentIntentIds(): bool { return $this->has('payment_intent_ids'); }
    /** Payment intents included when `expand` names `payment_intents`. [] (Value): {@see ExpandedPaymentIntentSummaryInput}. A payment intent's summary fields, including amount, status, and capture method, returned when the payment intent is expanded.
     * @return list<ExpandedPaymentIntentSummaryInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When payment_intents is omitted; use hasPaymentIntents() or valueOrDefault().
     */
    public function getPaymentIntents(): array { return $this->get('payment_intents'); }
    public function hasPaymentIntents(): bool { return $this->has('payment_intents'); }
    /** Payment link that created this order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * @return string
     * @throws SdkError When payment_link_id is omitted; use hasPaymentLinkId() or valueOrDefault().
     */
    public function getPaymentLinkId(): string { return $this->get('payment_link_id'); }
    public function hasPaymentLinkId(): bool { return $this->has('payment_link_id'); }
    /** Collection progress. Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An invoice write-off also completes collection without receiving the written-off amount. Value enum: "unpaid", "partially_paid", "paid".
     * @return string
     * @throws SdkError When payment_status is omitted; use hasPaymentStatus() or valueOrDefault().
     */
    public function getPaymentStatus(): string { return $this->get('payment_status'); }
    public function hasPaymentStatus(): bool { return $this->has('payment_status'); }
    /** The order edit waiting for its balance payment. While it is set, the units that edit removes can't join a fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer credentials. Always present with merchant credentials. Example: "oed_01KEZF7C00A6BQ4TBGWFDJ944A".
     * @return string|null
     * @throws SdkError When pending_order_edit_id is omitted; use hasPendingOrderEditId() or valueOrDefault().
     */
    public function getPendingOrderEditId(): string|null { return $this->get('pending_order_edit_id'); }
    public function hasPendingOrderEditId(): bool { return $this->has('pending_order_edit_id'); }
    /** When the buyer placed this order on account at checkout. Null when it was not placed on account. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface|null
     * @throws SdkError When placed_on_account_at is omitted; use hasPlacedOnAccountAt() or valueOrDefault().
     */
    public function getPlacedOnAccountAt(): string|\DateTimeInterface|null { return $this->get('placed_on_account_at'); }
    public function hasPlacedOnAccountAt(): bool { return $this->has('placed_on_account_at'); }
    /** Order that paid for this prepaid delivery. Null when this is not a prepaid delivery order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * @return string|null
     * @throws SdkError When prepayment_order_id is omitted; use hasPrepaymentOrderId() or valueOrDefault().
     */
    public function getPrepaymentOrderId(): string|null { return $this->get('prepayment_order_id'); }
    public function hasPrepaymentOrderId(): bool { return $this->has('prepayment_order_id'); }
    /** The order's money totals: subtotal, discounts, charges, tax, requested tip, and total. The money totals for an order or invoice: subtotal, discounts, charges, tax, requested tip, and total.
     * @return PricingAmountsInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When pricing_amounts is omitted; use hasPricingAmounts() or valueOrDefault().
     */
    public function getPricingAmounts(): mixed { return $this->get('pricing_amounts'); }
    public function hasPricingAmounts(): bool { return $this->has('pricing_amounts'); }
    /** IDs of the refunds that name this order. This includes refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`), which never count toward `refund_status` or the order's refunded amounts. [] (Value): string. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     * @return list<string>
     * @throws SdkError When refund_ids is omitted; use hasRefundIds() or valueOrDefault().
     */
    public function getRefundIds(): array { return $this->get('refund_ids'); }
    public function hasRefundIds(): bool { return $this->has('refund_ids'); }
    /** Refund progress for collected money. Refunds with `reason` `payment_returned` return money the order never received and don't count. Value enum: "none", "partially_refunded", "refunded".
     * @return string
     * @throws SdkError When refund_status is omitted; use hasRefundStatus() or valueOrDefault().
     */
    public function getRefundStatus(): string { return $this->get('refund_status'); }
    public function hasRefundStatus(): bool { return $this->has('refund_status'); }
    /** Value applied to this order from items the buyer returned, such as an exchange's replacement order. Included in settlement_amounts.paid_money. [] (Value): {@see OrderReturnCreditSettlementInput}. A return credit applied to an order payment, with the amount and the return and resolution it came from.
     * @return list<OrderReturnCreditSettlementInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When return_credit_settlements is omitted; use hasReturnCreditSettlements() or valueOrDefault().
     */
    public function getReturnCreditSettlements(): array { return $this->get('return_credit_settlements'); }
    public function hasReturnCreditSettlements(): bool { return $this->has('return_credit_settlements'); }
    /** ID of the return resolution that created this order as a replacement. Omitted for orders a return did not create. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     * @return string
     * @throws SdkError When return_resolution_id is omitted; use hasReturnResolutionId() or valueOrDefault().
     */
    public function getReturnResolutionId(): string { return $this->get('return_resolution_id'); }
    public function hasReturnResolutionId(): bool { return $this->has('return_resolution_id'); }
    /** How much of the order has been paid, refunded, credited, written off, and settled as tips, and what is still outstanding. The bill settlement amounts plus order overpayments, settled tips, debt discharged by final capture, and value order edits removed. Money collected, returned, waived, and still owed on a bill. Order settlement amounts with the net dispute loss available to eligible buyer credentials. dispute_lost_money (Required): {@see MoneyValueInput}. Principal lost to chargebacks on counted order payments. A later win removes that dispute from this amount. Excludes dispute fees and does not reopen outstanding_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code. disputed_money (Required): {@see MoneyValueInput}. Principal of open chargebacks on counted order payments. Inquiries and disputes on payment_returned payments contribute zero. Open disputes do not reduce net_collected_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code. exchange_refundable_money (Optional): {@see MoneyValueInput}. Remaining money available for an order refund when an exchange affects the order. Excludes return credit and payments reserved for processing refunds or applied to the exchange. Present on affected order reads, including when the amount is zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code. net_collected_money (Required): {@see SignedMoneyInput}. Collected principal: paid_money minus refunded_money minus dispute_lost_money. Can be negative when refunds and lost disputes exceed payments. Excludes processing and dispute fees; open disputes do not reduce this amount. Signed monetary amount represented as integer minor units plus an ISO 4217 currency code. overpaid_money (Required): {@see MoneyValueInput}. Money collected beyond what the order is owed and still held: not refunded and not taken back by a lost dispute or bank return. Write-offs do not create overpayments, and neither does value order edits removed: an edit's unrefunded_money reports what it still owes the buyer. Monetary amount represented as integer minor units plus an ISO 4217 currency code. pending_refund_money (Optional): {@see MoneyValueInput}. Collected order money reserved for refunds that are still processing. It reduces what can be refunded as soon as Flint records the refund. Present when the amount is greater than zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code. released_money (Required): {@see MoneyValueInput}. Authorized money a final capture released instead of collecting, which the order no longer owes. Monetary amount represented as integer minor units plus an ISO 4217 currency code. remaining_refundable_money (Optional): {@see MoneyValueInput}. Monetary amount represented as integer minor units plus an ISO 4217 currency code. removed_money (Required): {@see MoneyValueInput}. Value order edits removed from the order, which it no longer owes: removed units' value plus each edit's charge_refunds[].amount_money, whether that value was refunded or applied to lines the edit added. This reduces outstanding_money without changing paid_money or refunded_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code. settled_tip_money (Required): {@see MoneyValueInput}. Portion of the collected money settled as tips. Monetary amount represented as integer minor units plus an ISO 4217 currency code. subscription_credit_refundable_money (Optional): {@see MoneyValueInput}. Remaining money available for an order refund while the order funds a subscription renewal or change. Excludes money reserved for the credit, exchanges, and processing refunds. Present on affected order reads, including when the amount is zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code. outstanding_money (Required): {@see MoneyValueInput}. Money still owed on the bill, never below zero. Refunds return money already collected and do not add to it. Monetary amount represented as integer minor units plus an ISO 4217 currency code. paid_money (Required): {@see MoneyValueInput}. Money collected toward the bill, net of reversed payments. Excludes written-off debt. On orders, dispute losses do not reduce this amount. Monetary amount represented as integer minor units plus an ISO 4217 currency code. refunded_money (Required): {@see MoneyValueInput}. Money returned to the buyer from what was collected toward the bill. On orders, this counts successful refunds. Monetary amount represented as integer minor units plus an ISO 4217 currency code. written_off_money (Required): {@see MoneyValueInput}. Owed money waived as uncollectible. Reduces outstanding_money without increasing paid_money or net_collected_money. Cannot be refunded or used to fund an exchange. Monetary amount represented as integer minor units plus an ISO 4217 currency code. net_dispute_lost_money (Optional): {@see MoneyValueInput}. Principal lost to disputes and bank returns on counted order payments, less confirmed reinstatements. An unverified case contributes its full counted loss. Available on buyer order reads with a recorded loss. Use dispute_lost_money when this field is absent. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return array{'dispute_lost_money': array{'amount': string, 'currency': string}|object, 'disputed_money': array{'amount': string, 'currency': string}|object, 'exchange_refundable_money'?: array{'amount': string, 'currency': string}|object, 'net_collected_money': array{'amount': string, 'currency': string, ...}|object, 'overpaid_money': array{'amount': string, 'currency': string}|object, 'pending_refund_money'?: array{'amount': string, 'currency': string}|object, 'released_money': array{'amount': string, 'currency': string}|object, 'remaining_refundable_money'?: array{'amount': string, 'currency': string}|object, 'removed_money': array{'amount': string, 'currency': string}|object, 'settled_tip_money': array{'amount': string, 'currency': string}|object, 'subscription_credit_refundable_money'?: array{'amount': string, 'currency': string}|object, 'outstanding_money': array{'amount': string, 'currency': string}|object, 'paid_money': array{'amount': string, 'currency': string}|object, 'refunded_money': array{'amount': string, 'currency': string}|object, 'written_off_money': array{'amount': string, 'currency': string}|object, 'net_dispute_lost_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, ...}|object
     * @throws SdkError When settlement_amounts is omitted; use hasSettlementAmounts() or valueOrDefault().
     */
    public function getSettlementAmounts(): mixed { return $this->get('settlement_amounts'); }
    public function hasSettlementAmounts(): bool { return $this->has('settlement_amounts'); }
    /** Instructions for saving a payment method for a subscription order. Omitted when setup is unavailable. Client guidance for saving a payment method on the merchant's connected account.
     * @return SetupCollectionInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When setup_collection is omitted; use hasSetupCollection() or valueOrDefault().
     */
    public function getSetupCollection(): mixed { return $this->get('setup_collection'); }
    public function hasSetupCollection(): bool { return $this->has('setup_collection'); }
    /** ID of the shop that started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE".
     * @return string
     * @throws SdkError When shop_id is omitted; use hasShopId() or valueOrDefault().
     */
    public function getShopId(): string { return $this->get('shop_id'); }
    public function hasShopId(): bool { return $this->has('shop_id'); }
    /** Whether the order still accepts changes and new payments. An order closed as paid reopens if reversing a recorded invoice payment leaves an outstanding order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed order. Value enum: "open", "closed".
     * @return string
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** Subscription summary included when `expand` names `subscription`; `null` when expanded and this order does not bill a subscription. Present only when `expand` includes `subscription`; `null` when expanded and there is no related subscription. anyOf[1] (Value): {@see ExpandedSubscriptionSummaryInput}. A subscription's summary fields, including status, billing period, and next billing time, returned when the subscription is expanded. anyOf[2] (Value): null.
     * @return array{'billing_anchor_day': int, 'cancel_at_period_end': bool, 'created_at'?: string|\DateTimeInterface, 'current_period_end_at'?: string|\DateTimeInterface, 'current_period_start_at'?: string|\DateTimeInterface, 'customer_id': string, 'next_billing_at'?: string|\DateTimeInterface, 'status': string, 'subscription_id': string, 'subscription_plan_id': string, 'supported_actions'?: list<string>, 'terms_type': string, 'updated_at'?: string|\DateTimeInterface, ...}|object|null
     * @throws SdkError When subscription is omitted; use hasSubscription() or valueOrDefault().
     */
    public function getSubscription(): mixed { return $this->get('subscription'); }
    public function hasSubscription(): bool { return $this->has('subscription'); }
    /** Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped renewals do not advance the cycle. Format: uint64. minimum: 0.
     * @return int
     * @throws SdkError When subscription_cycle is omitted; use hasSubscriptionCycle() or valueOrDefault().
     */
    public function getSubscriptionCycle(): int { return $this->get('subscription_cycle'); }
    public function hasSubscriptionCycle(): bool { return $this->has('subscription_cycle'); }
    /** Time the subscriber changed delivery after this paid renewal was prepared. The order keeps its committed destination until you correct it or refund and replace it. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When subscription_delivery_changed_at is omitted; use hasSubscriptionDeliveryChangedAt() or valueOrDefault().
     */
    public function getSubscriptionDeliveryChangedAt(): string|\DateTimeInterface { return $this->get('subscription_delivery_changed_at'); }
    public function hasSubscriptionDeliveryChangedAt(): bool { return $this->has('subscription_delivery_changed_at'); }
    /** Position of this delivery among the deliveries one charge paid for, starting at 2. Null when this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
     * @return int|null
     * @throws SdkError When subscription_delivery_number is omitted; use hasSubscriptionDeliveryNumber() or valueOrDefault().
     */
    public function getSubscriptionDeliveryNumber(): int|null { return $this->get('subscription_delivery_number'); }
    public function hasSubscriptionDeliveryNumber(): bool { return $this->has('subscription_delivery_number'); }
    /** ID of the subscription this order bills. Absent on an order that isn't from a subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * @return string
     * @throws SdkError When subscription_id is omitted; use hasSubscriptionId() or valueOrDefault().
     */
    public function getSubscriptionId(): string { return $this->get('subscription_id'); }
    public function hasSubscriptionId(): bool { return $this->has('subscription_id'); }
    /** Plan summary included when `expand` names `subscription_plan`; `null` when expanded and this order does not bill a subscription plan. Present only when `expand` includes `subscription_plan`; `null` when expanded and there is no related subscription plan. anyOf[1] (Value): {@see ExpandedSubscriptionPlanSummaryInput}. A subscription plan's summary fields, including name, billing interval, currency, and status, returned when the plan is expanded. anyOf[2] (Value): null.
     * @return array{'billing_interval': string, 'billing_interval_count': int, 'billing_interval_options'?: list<SubscriptionIntervalOptionInput|array<array-key, mixed>|\stdClass>, 'created_at'?: string|\DateTimeInterface, 'currency': string, 'description'?: string, 'line_items'?: list<SubscriptionPlanLineItemInput|array<array-key, mixed>|\stdClass>, 'name': string, 'setup_fee_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'status': string, 'subscription_plan_id': string, 'trial_period_days'?: int, 'updated_at'?: string|\DateTimeInterface, ...}|object|null
     * @throws SdkError When subscription_plan is omitted; use hasSubscriptionPlan() or valueOrDefault().
     */
    public function getSubscriptionPlan(): mixed { return $this->get('subscription_plan'); }
    public function hasSubscriptionPlan(): bool { return $this->has('subscription_plan'); }
    /** ID of the subscription plan this order bills. Absent on an order that isn't from a subscription. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     * @return string
     * @throws SdkError When subscription_plan_id is omitted; use hasSubscriptionPlanId() or valueOrDefault().
     */
    public function getSubscriptionPlanId(): string { return $this->get('subscription_plan_id'); }
    public function hasSubscriptionPlanId(): bool { return $this->has('subscription_plan_id'); }
    /** Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure is allowed, and pay while open without an active attempt and with an outstanding balance or payment-method setup available. Always present with merchant credentials. [] enum: "close", "pay", "resolve_inventory_exception". [] (Value): string.  Value enum: "close", "pay", "resolve_inventory_exception".
     * @return list<string>
     * @throws SdkError When supported_actions is omitted; use hasSupportedActions() or valueOrDefault().
     */
    public function getSupportedActions(): array { return $this->get('supported_actions'); }
    public function hasSupportedActions(): bool { return $this->has('supported_actions'); }
    /** The order's tax state: whether tax is enabled, its status, location, exemption, and per-jurisdiction rows. An order's tax state, including its mode, price mode, status, location, exemption, and tax breakdowns.
     * @return OrderTaxInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When tax is omitted; use hasTax() or valueOrDefault().
     */
    public function getTax(): mixed { return $this->get('tax'); }
    public function hasTax(): bool { return $this->has('tax'); }
    /** Event and tickets this order sold through an event payment link. Absent on other orders. Event details for a ticketed order: name, location, start time, time zone, and the tickets issued.
     * @return TicketedEventInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When ticketed_event is omitted; use hasTicketedEvent() or valueOrDefault().
     */
    public function getTicketedEvent(): mixed { return $this->get('ticketed_event'); }
    public function hasTicketedEvent(): bool { return $this->has('ticketed_event'); }
    /** Tips on the order, each with its requested, settled, and refunded amounts. A tip cleared before payment stays listed as canceled. [] (Value): {@see TipInput}. A tip on an order, with its requested, settled, and refunded amounts, status, and how it was paid.
     * @return list<TipInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When tips is omitted; use hasTips() or valueOrDefault().
     */
    public function getTips(): array { return $this->get('tips'); }
    public function hasTips(): bool { return $this->has('tips'); }
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When updated_at is omitted; use hasUpdatedAt() or valueOrDefault().
     */
    public function getUpdatedAt(): string|\DateTimeInterface { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
    /** Order version for optimistic concurrency. Send this value as the expected version when changing the order. Increases with every change to the order. Ignore an order webhook snapshot whose version is lower than one you have already applied. Format: int64.
     * @return int
     * @throws SdkError When version is omitted; use hasVersion() or valueOrDefault().
     */
    public function getVersion(): int { return $this->get('version'); }
    public function hasVersion(): bool { return $this->has('version'); }
}
