<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\OrderPaymentAttempt|null $active_payment_attempt The payment attempt currently collecting this order. Omitted when no attempt is active or its collection surface belongs to another caller.
 * @property-read string|null $active_payment_review_id The earliest open or resolving payment review on this order's counted payments. `null` when no review is open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present with merchant credentials.
 * @property-read \Flint\Model\OrderAuthorizationAmounts|null $authorization_amounts The amounts authorized and still capturable on the order's payments.
 * @property-read list<\Flint\Model\OrderGiftCardSelection>|null $available_store_credit Spendable cards linked to the customer authorized to use store credit in this checkout. Available with the headless checkout token for a merchant-named customer or a credential issued by checkout email confirmation. Omitted when no credit is available.
 * @property-read \Flint\Model\BillingContact|null $billing_contact Billing name and address from the payment credential used in Checkout or an embedded order payment. Read the order after payment settles. Omitted for buyer credentials and when no billing details were recorded.
 * @property-read \Flint\Model\CheckoutBuyerContact|null $buyer_contact Email and phone saved when payment started, from the pay request or checkout session. After payment, Flint can fill an empty phone field on the linked customer and can also fill an empty email field for checkout sessions.
 * @property-read string|null $buyer_note A note to the buyer.
 * @property-read list<\Flint\Model\OrderCharge> $charges Charges added to the order, such as delivery or service fees, each with its applied amount, tax, and refunded amount.
 * @property-read list<string> $checkout_session_ids IDs of the checkout sessions opened for this order.
 * @property-read string|null $client_reference Your server sets this reference when it creates the checkout session or order. For checkout started from a payment link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and verify it before using it to identify the buyer. `null` when no reference was set. Available only to merchant credentials and in webhooks. Always present with merchant credentials.
 * @property-read string|null $closed_at When the order last closed. Present exactly when status is closed.
 * @property-read 'invoice_voided'|'paid'|'closed_by_merchant'|'checkout_expired'|'written_off'|'superseded'|'return_resolution_canceled'|'other'|string|null $closed_reason Why the order closed. Present exactly when status is closed. Flint returns other for an unrecognized reason and may add new values.
 * @property-read string|null $closed_reason_message The caller note supplied when closing the order. System closures leave it absent. It is not shown to the buyer.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read list<\Flint\Model\CustomFieldAnswerCheckbox|\Flint\Model\CustomFieldAnswerDropdown|\Flint\Model\CustomFieldAnswerText|\Flint\Model\CustomFieldAnswerTextarea>|null $custom_field_answers The buyer’s answers in question order. Flint records payment link answers when the link is resolved and session-defined answers when payment starts. Each answer keeps the field’s key, label, and type from that moment. Session-defined checkboxes appear even when unchecked. Older payment link orders can instead have answers in metadata as custom_field_<key>. Deleting the customer removes the answers. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials.
 * @property-read \Flint\Model\ExpandedCustomerSummary|null $customer Customer summary included when `expand` names `customer`; `null` when expanded and no customer is linked. Present only when `expand` includes `customer`; `null` when expanded and there is no related customer.
 * @property-read string|null $customer_id ID of the customer this order belongs to.
 * @property-read list<\Flint\Model\DeferredPromotion> $deferred_promotions Promotions accepted at subscription signup. They attach when the subscription is provisioned and first discount its first charged cycle. They do not discount this order and are separate from discounts and order totals. Always present; empty when no promotions are deferred.
 * @property-read \Flint\Model\OrderDeliverySummary|null $delivery Method, type and recipient of governing_delivery_selection_id. The address remains in delivery_destination. Omitted when no shipment or local-delivery selection governs the order.
 * @property-read \Flint\Model\OrderDeliveryDestination|null $delivery_destination The shipment or local-delivery destination committed for this order. Payment freezes this value; fulfillment recipient changes do not replace it. Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * @property-read list<\Flint\Model\OrderDiscount> $discounts Discounts applied to the order, each with its amount, status, and the line items and charges it covers.
 * @property-read 'none'|'inquiry_needs_response'|'inquiry_under_review'|'inquiry_closed'|'needs_response'|'under_review'|'won'|'lost'|'prevented'|'other'|string|null $dispute_status Aggregate dispute state across the order's counted payment intents, excluding payment_returned. Always returned to merchant credentials and omitted from buyer reads. Open states take precedence in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always present with merchant credentials.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read 'not_fulfilled'|'partially_fulfilled'|'fulfilled'|'canceled'|'not_applicable'|'closed'|string|null $fulfillment_status Aggregate progress across the order's fulfillment quantities. Units refunded before handoff are no longer required.
 * @property-read list<\Flint\Model\Fulfillment> $fulfillments Fulfillments created for the order, each covering a set of its line items.
 * @property-read \Flint\Model\OrderGiftCardEstimate|null $gift_card_estimate An estimate of how the order balance splits between gift cards and the payment processor.
 * @property-read list<\Flint\Model\OrderGiftCardSettlement> $gift_card_settlements The gift card redemptions applied to the order's payments.
 * @property-read bool $gift_card_tender_enabled Whether gift cards can pay for this order now. Gift cards pay only USD orders that still accept changes, are not subscription purchases, and whose merchant has at least one gift card that is not closed in this environment. Gift cards cannot fund gift card purchases; this is false when those purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent but open card still counts.
 * @property-read list<\Flint\Model\OrderGiftCardSelection> $gift_cards Gift cards available to pay the order, with each card's available balance.
 * @property-read string|null $governing_delivery_selection_id ID of the delivery selection that governs this order, including pickup choices without a delivery destination: the checkout's provisional selection before payment, and the selection a payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order. While set, change the destination through the delivery selection.
 * @property-read \Flint\Model\OrderHandoverCarryOut|\Flint\Model\OrderHandoverPickup|null $handover How the buyer receives goods at a location in place of a delivery selection. Payment records a completed carry-out or creates an open pickup. Absent without a handover.
 * @property-read bool $has_unshipped_quantity Whether any quantity is still waiting for handoff. True when fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over. Failed and no-show fulfillments count only through quantity they release. This field is computed at read time and is independent of payment status.
 * @property-read string|null $internal_note A note for your team. Buyer reads leave it out.
 * @property-read 'inventory_deduction_failed'|'inventory_handoff_failed'|'auto_refund_required'|'auto_refund_failed'|'policy_resolution_failed'|'other'|string|null $inventory_exception_reason Why inventory could not be committed after payment. The cause remains after resolution. Omitted when no reason was recorded. Unrecognized reasons are returned as other; new values may be added.
 * @property-read string|null $inventory_exception_resolution_message The merchant note supplied when resolving the inventory exception. It is not shown to the buyer.
 * @property-read 'paid_inventory_failed'|'resolved'|string|null $inventory_exception_status Whether an inventory problem after payment needs attention.
 * @property-read string|null $inventory_reservation_id The reservation holding stock for this order, when one exists.
 * @property-read \Flint\Model\InventoryRoutingSource|null $inventory_routing_source Where this order's tracked demand is routed. Required before an order containing tracked variants can hold stock.
 * @property-read \Flint\Model\ExpandedInvoiceSummary|null $invoice Present only when `expand` includes `invoice`; `null` when expanded and there is no related invoice.
 * @property-read string|null $invoice_id The invoice associated with this order. Null when the order has no linked invoice. A replacement invoice updates this ID. Voiding an invoice preserves the link except when a subscription renewal resumes payment on its order after stock becomes available.
 * @property-read bool $is_on_payment_terms Whether the order is on payment terms: its invoice is issued, has a balance, and was due after the day it was issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so it changes without advancing the order's `version`. `false` for an order with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or written off.
 * @property-read list<\Flint\Model\OrderLineItem> $line_items Items the order sells, each with its pricing, tax, and fulfillment quantities.
 * @property-read \Flint\Model\OrderLoyalty|null $loyalty Loyalty for an active program or a recorded earning decision. Null when there is neither an active program nor a recorded decision, or when loyalty data is temporarily unavailable. Points can change without advancing the order version. Order webhooks omit this field. Read the order for current points, or use loyalty_transaction.created and loyalty_account.updated to follow postings.
 * @property-read string $merchant_id ID of the merchant this resource belongs to.
 * @property-read array<string, string>|null $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read string $order_id Unique identifier for this order, prefixed `ord_`.
 * @property-read string|null $order_number Human-readable order number for receipts and merchant reference.
 * @property-read 'virtual_terminal'|'payment_link'|'shop'|'checkout'|'api'|'subscription'|'invoice'|string|null $origin How the order was created. invoice means a Quick Pay invoice created the order; attaching an invoice to an existing order preserves its origin.
 * @property-read string|null $paid_at When the current paid state began, including a final capture that releases the remaining balance. A reversal that reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an order whose balance was written off without being paid.
 * @property-read \Flint\Model\PaymentCollection|null $payment_collection Payment options and collection instructions for the order's outstanding balance. Omitted when collection is unavailable to this caller.
 * @property-read list<string> $payment_intent_ids IDs of the payment intents created to collect this order.
 * @property-read list<\Flint\Model\ExpandedPaymentIntentSummary>|null $payment_intents Payment intents included when `expand` names `payment_intents`.
 * @property-read string|null $payment_link_id Payment link that created this order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders.
 * @property-read 'unpaid'|'partially_paid'|'paid'|string $payment_status Collection progress. Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An invoice write-off also completes collection without receiving the written-off amount.
 * @property-read string|null $pending_order_edit_id The order edit waiting for its balance payment. While it is set, the units that edit removes can't join a fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer credentials. Always present with merchant credentials.
 * @property-read string|null $placed_on_account_at When the buyer placed this order on account at checkout. Null when it was not placed on account.
 * @property-read string|null $prepayment_order_id Order that paid for this prepaid delivery. Null when this is not a prepaid delivery order.
 * @property-read \Flint\Model\PricingAmounts $pricing_amounts The order's money totals: subtotal, discounts, charges, tax, requested tip, and total.
 * @property-read list<string> $refund_ids IDs of the refunds that name this order. This includes refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`), which never count toward `refund_status` or the order's refunded amounts.
 * @property-read 'none'|'partially_refunded'|'refunded'|string $refund_status Refund progress for collected money. Refunds with `reason` `payment_returned` return money the order never received and don't count.
 * @property-read list<\Flint\Model\OrderReturnCreditSettlement> $return_credit_settlements Value applied to this order from items the buyer returned, such as an exchange's replacement order. Included in settlement_amounts.paid_money.
 * @property-read string|null $return_resolution_id ID of the return resolution that created this order as a replacement. Omitted for orders a return did not create.
 * @property-read \Flint\Model\OrderSettlementAmounts $settlement_amounts How much of the order has been paid, refunded, credited, written off, and settled as tips, and what is still outstanding.
 * @property-read \Flint\Model\SetupCollection|null $setup_collection Instructions for saving a payment method for a subscription order. Omitted when setup is unavailable.
 * @property-read string|null $shop_id ID of the shop that started checkout.
 * @property-read 'open'|'closed'|string $status Whether the order still accepts changes and new payments. An order closed as paid reopens if reversing a recorded invoice payment leaves an outstanding order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed order.
 * @property-read \Flint\Model\ExpandedSubscriptionSummary|null $subscription Subscription summary included when `expand` names `subscription`; `null` when expanded and this order does not bill a subscription. Present only when `expand` includes `subscription`; `null` when expanded and there is no related subscription.
 * @property-read int|null $subscription_cycle Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped renewals do not advance the cycle.
 * @property-read string|null $subscription_delivery_changed_at Time the subscriber changed delivery after this paid renewal was prepared. The order keeps its committed destination until you correct it or refund and replace it.
 * @property-read int|null $subscription_delivery_number Position of this delivery among the deliveries one charge paid for, starting at 2. Null when this is not a prepaid delivery order.
 * @property-read string|null $subscription_id ID of the subscription this order bills. Absent on an order that isn't from a subscription.
 * @property-read \Flint\Model\ExpandedSubscriptionPlanSummary|null $subscription_plan Plan summary included when `expand` names `subscription_plan`; `null` when expanded and this order does not bill a subscription plan. Present only when `expand` includes `subscription_plan`; `null` when expanded and there is no related subscription plan.
 * @property-read string|null $subscription_plan_id ID of the subscription plan this order bills. Absent on an order that isn't from a subscription.
 * @property-read list<'close'|'pay'|'resolve_inventory_exception'|string>|null $supported_actions Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure is allowed, and pay while open without an active attempt and with an outstanding balance or payment-method setup available. Always present with merchant credentials.
 * @property-read \Flint\Model\OrderTax $tax The order's tax state: whether tax is enabled, its status, location, exemption, and per-jurisdiction rows.
 * @property-read \Flint\Model\TicketedEvent|null $ticketed_event Event and tickets this order sold through an event payment link. Absent on other orders.
 * @property-read list<\Flint\Model\Tip> $tips Tips on the order, each with its requested, settled, and refunded amounts. A tip cleared before payment stays listed as canceled.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Order version for optimistic concurrency. Send this value as the expected version when changing the order. Increases with every change to the order. Ignore an order webhook snapshot whose version is lower than one you have already applied.
 */
class Order extends \Flint\FlintObject
{
    protected const FIELDS = ['active_payment_attempt', 'active_payment_review_id', 'authorization_amounts', 'available_store_credit', 'billing_contact', 'buyer_contact', 'buyer_note', 'charges', 'checkout_session_ids', 'client_reference', 'closed_at', 'closed_reason', 'closed_reason_message', 'created_at', 'custom_field_answers', 'customer', 'customer_id', 'deferred_promotions', 'delivery', 'delivery_destination', 'discounts', 'dispute_status', 'external_reference_id', 'fulfillment_status', 'fulfillments', 'gift_card_estimate', 'gift_card_settlements', 'gift_card_tender_enabled', 'gift_cards', 'governing_delivery_selection_id', 'handover', 'has_unshipped_quantity', 'internal_note', 'inventory_exception_reason', 'inventory_exception_resolution_message', 'inventory_exception_status', 'inventory_reservation_id', 'inventory_routing_source', 'invoice', 'invoice_id', 'is_on_payment_terms', 'line_items', 'loyalty', 'merchant_id', 'metadata', 'order_id', 'order_number', 'origin', 'paid_at', 'payment_collection', 'payment_intent_ids', 'payment_intents', 'payment_link_id', 'payment_status', 'pending_order_edit_id', 'placed_on_account_at', 'prepayment_order_id', 'pricing_amounts', 'refund_ids', 'refund_status', 'return_credit_settlements', 'return_resolution_id', 'settlement_amounts', 'setup_collection', 'shop_id', 'status', 'subscription', 'subscription_cycle', 'subscription_delivery_changed_at', 'subscription_delivery_number', 'subscription_id', 'subscription_plan', 'subscription_plan_id', 'supported_actions', 'tax', 'ticketed_event', 'tips', 'updated_at', 'version'];
    protected const TYPES = [
        'active_payment_attempt' => \Flint\Model\OrderPaymentAttempt::class,
        'authorization_amounts' => \Flint\Model\OrderAuthorizationAmounts::class,
        'available_store_credit' => [\Flint\Model\OrderGiftCardSelection::class],
        'billing_contact' => \Flint\Model\BillingContact::class,
        'buyer_contact' => \Flint\Model\CheckoutBuyerContact::class,
        'charges' => [\Flint\Model\OrderCharge::class],
        'custom_field_answers' => [['custom_field_type' => ['checkbox' => \Flint\Model\CustomFieldAnswerCheckbox::class, 'dropdown' => \Flint\Model\CustomFieldAnswerDropdown::class, 'text' => \Flint\Model\CustomFieldAnswerText::class, 'textarea' => \Flint\Model\CustomFieldAnswerTextarea::class]]],
        'customer' => \Flint\Model\ExpandedCustomerSummary::class,
        'deferred_promotions' => [\Flint\Model\DeferredPromotion::class],
        'delivery' => \Flint\Model\OrderDeliverySummary::class,
        'delivery_destination' => \Flint\Model\OrderDeliveryDestination::class,
        'discounts' => [\Flint\Model\OrderDiscount::class],
        'fulfillments' => [\Flint\Model\Fulfillment::class],
        'gift_card_estimate' => \Flint\Model\OrderGiftCardEstimate::class,
        'gift_card_settlements' => [\Flint\Model\OrderGiftCardSettlement::class],
        'gift_cards' => [\Flint\Model\OrderGiftCardSelection::class],
        'handover' => ['type' => ['carry_out' => \Flint\Model\OrderHandoverCarryOut::class, 'pickup' => \Flint\Model\OrderHandoverPickup::class]],
        'inventory_routing_source' => \Flint\Model\InventoryRoutingSource::class,
        'invoice' => \Flint\Model\ExpandedInvoiceSummary::class,
        'line_items' => [\Flint\Model\OrderLineItem::class],
        'loyalty' => \Flint\Model\OrderLoyalty::class,
        'metadata' => ['*' => null],
        'payment_collection' => \Flint\Model\PaymentCollection::class,
        'payment_intents' => [\Flint\Model\ExpandedPaymentIntentSummary::class],
        'pricing_amounts' => \Flint\Model\PricingAmounts::class,
        'return_credit_settlements' => [\Flint\Model\OrderReturnCreditSettlement::class],
        'settlement_amounts' => \Flint\Model\OrderSettlementAmounts::class,
        'setup_collection' => \Flint\Model\SetupCollection::class,
        'subscription' => \Flint\Model\ExpandedSubscriptionSummary::class,
        'subscription_plan' => \Flint\Model\ExpandedSubscriptionPlanSummary::class,
        'tax' => \Flint\Model\OrderTax::class,
        'ticketed_event' => \Flint\Model\TicketedEvent::class,
        'tips' => [\Flint\Model\Tip::class],
    ] + parent::TYPES;
}
