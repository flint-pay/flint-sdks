<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\SignedMoney $amount_money Signed gross amount of this balance movement, before any fee.
 * @property-read string|null $available_at When the funds become, or became, available to pay out. Present on pending transactions as the expected time; status says whether they are available now.
 * @property-read string $balance_transaction_id Stable identifier of this balance transaction.
 * @property-read string $currency ISO 4217 currency code.
 * @property-read string|null $description Short text describing the movement, from Flint or your processor. Use it for display, not for matching.
 * @property-read list<\Flint\Model\BalanceTransactionFeeDetail>|null $fee_details Fee sources on a payment charged a platform fee or a processor fee billed directly to the connected account. Amounts are zero or positive and sum to the magnitude of fee_money. These are the original charges; later refunds do not reduce them. Absent on other movements.
 * @property-read \Flint\Model\SignedMoney $fee_money Fee deducted from this balance movement. On payments, this is processing_fee_money plus every add-on fee in add_on_fees plus platform_fee.amount_money when a partner app charged a platform fee; the payment intent carries Flint's breakdown. When your processor bills the connected account directly, this also includes the processor's processing fee. On disputes and dispute reversals, this includes the processor's dispute fee charged to your balance or actually returned to it. Charges are positive; returned fees are negative. A dispute of -4200 with a fee of 1500 has a net amount of -5700. A won dispute does not by itself return the fee.
 * @property-read string $merchant_id Merchant whose balance this transaction moved.
 * @property-read \Flint\Model\SignedMoney $net_money Signed net amount of the movement: amount_money minus fee_money in the same currency.
 * @property-read string $occurred_at When the balance movement happened.
 * @property-read \Flint\Model\ExpandedOrderSummary|null $order The order, inlined when you request expand=order. null when expanded and the transaction has no order_id. Present only when `expand` includes `order`; `null` when expanded and there is no related order.
 * @property-read string|null $order_id The Flint order this movement relates to, such as the order a payment was for. Absent when the movement isn't tied to an order.
 * @property-read string|null $payout_id The payout that carried this balance transaction to your bank. Set once, when that payout's contents are prepared, and never changed afterward, including if the payout later fails or is reversed. Absent until then, and on transactions no payout carries.
 * @property-read list<string> $related_balance_transaction_ids Earlier balance transactions this one is linked to, including the exact payment principal a refund returns, the payout transaction that a payout_failure, payout_cancellation, or payout_reversal returns, or the collection a merchant_billing_collection_reversal reverses. Empty when there are none.
 * @property-read \Flint\Model\ResourceReference|null $related_resource The Flint resource behind this movement: a payment_intent, payment_split, refund, dispute, payout, payout_destination, merchant_billing_invoice, or platform_fee_payout. Absent when the movement has none.
 * @property-read 'pending'|'available'|string $status Whether the funds can be paid out yet: pending until they become available, then available. Only these two values appear, and the change to available sends balance_transaction.updated.
 * @property-read 'inbound_payout'|'inbound_payout_failure'|'payment'|'refund'|'dispute'|'dispute_reversal'|'return'|'recovery'|'payout'|'payout_failure'|'payout_cancellation'|'payout_reversal'|'payout_advance'|'payout_advance_funding'|'reserve_hold'|'reserve_release'|'adjustment'|'merchant_billing_collection'|'merchant_billing_collection_reversal'|'platform_fee_refund'|'platform_fee_payout'|'platform_fee_payout_reversal'|'payment_split'|'payment_split_reversal'|'payment_split_reinstatement'|'payment_split_failure'|'seller_shortfall_coverage'|'seller_shortfall_coverage_reversal'|'other'|string $type Kind of balance movement. Unmapped movement types are returned as other.
 */
class BalanceTransaction extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'available_at', 'balance_transaction_id', 'currency', 'description', 'fee_details', 'fee_money', 'merchant_id', 'net_money', 'occurred_at', 'order', 'order_id', 'payout_id', 'related_balance_transaction_ids', 'related_resource', 'status', 'type'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\SignedMoney::class,
        'fee_details' => [\Flint\Model\BalanceTransactionFeeDetail::class],
        'fee_money' => \Flint\Model\SignedMoney::class,
        'net_money' => \Flint\Model\SignedMoney::class,
        'order' => \Flint\Model\ExpandedOrderSummary::class,
        'related_resource' => \Flint\Model\ResourceReference::class,
    ] + parent::TYPES;
}
