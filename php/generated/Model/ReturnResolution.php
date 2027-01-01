<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'buyer_payment'|'manual_release'|string|null $action_reason Why a requires_action resolution is waiting. buyer_payment means the buyer must pay the exchange balance; manual_release means the merchant must release the resolution.
 * @property-read 'buyer'|'merchant'|string|null $action_required_by Who has to act while the resolution's status is `requires_action`.
 * @property-read list<\Flint\Model\ReturnResolutionAdjustment> $adjustments Fees and credits applied to the resolution's amounts.
 * @property-read \Flint\Model\Money $buyer_payment_amount_money Amount the buyer owes when deduction_money and replacement_total_money exceed returned_total_money plus credit_adjustment_money. Zero when the buyer is owed a refund and for no_monetary_action.
 * @property-read \Flint\Model\Money $buyer_refund_amount_money Value returned to the buyer: returned_total_money plus credit_adjustment_money, minus deduction_money and replacement_total_money, when that balance is zero or more. For store_credit, the value issued on new gift cards. Zero for no_monetary_action.
 * @property-read string|null $canceled_at RFC3339 timestamp.
 * @property-read \Flint\Model\ReturnActor|null $canceled_by Who canceled the resolution. Merchant reads only.
 * @property-read 'buyer_request'|'merchant_request'|'duplicate'|'expired'|'created_in_error'|'other'|string|null $cancellation_reason Why the resolution was canceled.
 * @property-read string|null $cancellation_reason_message Detail sent with the cancellation. Merchant reads only.
 * @property-read string|null $confirmed_at RFC3339 timestamp.
 * @property-read \Flint\Model\ReturnActor|null $confirmed_by Who confirmed the resolution.
 * @property-read string|null $corrects_return_resolution_id ID of the settled resolution this correction adjusts. Present only when `resolution_type` is `correction`.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read \Flint\Model\ReturnActor $created_by Who created the resolution.
 * @property-read \Flint\Model\Money $credit_adjustment_money Credits added by the resolution's adjustments.
 * @property-read \Flint\Model\Money $deduction_money Deductions taken by the resolution's adjustments, such as a restocking fee.
 * @property-read \Flint\Model\Money|null $dispute_covered_money Share of the original-payment refund entitlement already returned to the buyer through a verified lost chargeback or bank return. Returned on merchant GET, list, and Return expansion reads when coverage can be evaluated. Zero when no verified loss covers the refund. Before the first Refund, it can change without a new resolution version or event. Omitted from writes and webhooks.
 * @property-read list<\Flint\Model\ReturnResolutionExecutionBlocker> $execution_blockers What a confirmed resolution is still waiting for. Empty when nothing is.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read 'refund_payment_balance_unavailable'|'refund_payment_disputed'|'gift_card_refund_destination_required'|'store_credit_unavailable'|'refund_creation_failed'|'refund_failed'|'refund_line_value_unavailable'|'payment_intent_creation_failed'|'payment_failed'|'exchange_funding_changed'|'replacement_order_creation_failed'|'replacement_fulfillment_canceled'|'resolution_effect_failed'|string|null $failure_code Reason code for a failed Return resolution, when available. refund_payment_balance_unavailable means the original payments cannot fund the resolution; check for disputes and previous refunds before adjusting the resolution. refund_payment_disputed means a dispute blocked the refund. Retry after the dispute closes in your favor. refund_line_value_unavailable means another refund already returned part of an order line, so retrying cannot succeed; cancel the resolution and resolve the line for fewer units or without a refund. replacement_fulfillment_canceled means the replacement Order's fulfillment was canceled, so it won't be sent. gift_card_refund_destination_required means the original gift card cannot accept the refund; retry with gift_card_refund_destination set to new_gift_card. store_credit_unavailable means the original payment cannot fund store credit; cancel the resolution and create a refund resolution.
 * @property-read string|null $failure_message Explanation of a failed Return resolution, when available.
 * @property-read string|null $fulfilled_at When the resolution completed.
 * @property-read 'original'|'new_gift_card'|string|null $gift_card_refund_destination Where the gift-card-paid portion is refunded. original credits the original gift card; new_gift_card issues new gift cards. Accepted for refund, exchange, and correction, except a correction of store_credit. Omit for store_credit, replacement, and no_monetary_action; sending it returns INVALID_REQUEST with a NOT_ALLOWED detail at gift_card_refund_destination and conflicting_fields naming resolution_type. Store credit and its corrections always issue new gift cards. PATCH can change it only while proposed. Retry persists the chosen destination before starting the new attempt.
 * @property-read list<\Flint\Model\ReturnResolutionLineItem> $line_items Return lines and quantities the resolution covers. Absent on a correction.
 * @property-read array<string, string> $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read list<string> $payment_intent_ids IDs of the payment intents that collect the buyer's balance for this resolution, in the order Flint linked them. Empty until a payment exists.
 * @property-read list<\Flint\Model\ExpandedPaymentIntentSummary>|null $payment_intents Present only when `expand` includes `payment_intents`. Summaries of the payment intents in `payment_intent_ids`, in the same order.
 * @property-read 'original_price'|'current_price'|'merchant_agreed_price'|string|null $pricing_basis How replacement lines are priced. Present on exchanges and replacements.
 * @property-read list<string> $refund_ids IDs of the Refunds that pay the buyer for this resolution, in the order Flint linked them. Empty until a Refund exists.
 * @property-read list<\Flint\Model\Refund>|null $refunds Present only when `expand` includes `refunds`. The refunds in `refund_ids`, in the same order.
 * @property-read list<\Flint\Model\ReturnReplacementLineItem> $replacement_line_items Merchandise the buyer receives instead, for an exchange or replacement.
 * @property-read \Flint\Model\ExpandedOrderSummary|null $replacement_order Present only when `expand` includes `replacement_order`; `null` when expanded and there is no related order.
 * @property-read string|null $replacement_order_id ID of the replacement Order Flint created for an exchange or replacement. Absent until it exists.
 * @property-read \Flint\Model\Money $replacement_total_money Total of the replacement items the buyer receives.
 * @property-read 'refund'|'exchange'|'replacement'|'store_credit'|'no_monetary_action'|'correction'|string $resolution_type What the buyer gets for the approved quantity.
 * @property-read string $return_id ID of the Return the resolution belongs to.
 * @property-read string|null $return_policy_id Policy that owns return_policy_revision_id. `null` when return_policy_revision_id is null.
 * @property-read string|null $return_policy_revision_id ID of the return policy revision that judged the lines. Set only when Flint created the resolution itself and no merchant decision overrode the policy. Absent otherwise, including on resolutions you create and on corrections.
 * @property-read string $return_resolution_id Unique identifier for this return resolution, prefixed `retres_`.
 * @property-read \Flint\Model\Money $returned_total_money Value of the returned units this resolution covers. Zero for no_monetary_action.
 * @property-read 'proposed'|'pending'|'requires_action'|'completed'|'failed'|'canceled'|string $status completed means the buyer has the value: every linked Refund succeeded, any balance was collected, and any replacement Order's fulfillment_status is fulfilled or not_applicable.
 * @property-read list<'cancel'|'checkout_session'|'confirm'|'release'|'retry'|string> $supported_actions Actions that can succeed now. checkout_session is listed while a replacement Order needs a buyer payment, including when the parent Return is not open. Other actions require an open Return. A failed resolution lists retry while it has a failed effect and its failure code permits retry. It lists cancel when it never created a Refund, PaymentIntent, or Order.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class ReturnResolution extends \Flint\FlintObject
{
    protected const FIELDS = ['action_reason', 'action_required_by', 'adjustments', 'buyer_payment_amount_money', 'buyer_refund_amount_money', 'canceled_at', 'canceled_by', 'cancellation_reason', 'cancellation_reason_message', 'confirmed_at', 'confirmed_by', 'corrects_return_resolution_id', 'created_at', 'created_by', 'credit_adjustment_money', 'deduction_money', 'dispute_covered_money', 'execution_blockers', 'external_reference_id', 'failure_code', 'failure_message', 'fulfilled_at', 'gift_card_refund_destination', 'line_items', 'metadata', 'payment_intent_ids', 'payment_intents', 'pricing_basis', 'refund_ids', 'refunds', 'replacement_line_items', 'replacement_order', 'replacement_order_id', 'replacement_total_money', 'resolution_type', 'return_id', 'return_policy_id', 'return_policy_revision_id', 'return_resolution_id', 'returned_total_money', 'status', 'supported_actions', 'updated_at', 'version'];
    protected const TYPES = [
        'adjustments' => [\Flint\Model\ReturnResolutionAdjustment::class],
        'buyer_payment_amount_money' => \Flint\Model\Money::class,
        'buyer_refund_amount_money' => \Flint\Model\Money::class,
        'canceled_by' => \Flint\Model\ReturnActor::class,
        'confirmed_by' => \Flint\Model\ReturnActor::class,
        'created_by' => \Flint\Model\ReturnActor::class,
        'credit_adjustment_money' => \Flint\Model\Money::class,
        'deduction_money' => \Flint\Model\Money::class,
        'dispute_covered_money' => \Flint\Model\Money::class,
        'execution_blockers' => [\Flint\Model\ReturnResolutionExecutionBlocker::class],
        'line_items' => [\Flint\Model\ReturnResolutionLineItem::class],
        'metadata' => ['*' => null],
        'payment_intents' => [\Flint\Model\ExpandedPaymentIntentSummary::class],
        'refunds' => [\Flint\Model\Refund::class],
        'replacement_line_items' => [\Flint\Model\ReturnReplacementLineItem::class],
        'replacement_order' => \Flint\Model\ExpandedOrderSummary::class,
        'replacement_total_money' => \Flint\Model\Money::class,
        'returned_total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
