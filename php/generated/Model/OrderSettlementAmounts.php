<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $dispute_lost_money Principal lost to chargebacks on counted order payments. A later win removes that dispute from this amount. Excludes dispute fees and does not reopen outstanding_money.
 * @property-read \Flint\Model\Money $disputed_money Principal of open chargebacks on counted order payments. Inquiries and disputes on payment_returned payments contribute zero. Open disputes do not reduce net_collected_money.
 * @property-read \Flint\Model\Money|null $exchange_refundable_money Remaining money available for an order refund when an exchange affects the order. Excludes return credit and payments reserved for processing refunds or applied to the exchange. Present on affected order reads, including when the amount is zero.
 * @property-read \Flint\Model\SignedMoney $net_collected_money Collected principal: paid_money minus refunded_money minus dispute_lost_money. Can be negative when refunds and lost disputes exceed payments. Excludes processing and dispute fees; open disputes do not reduce this amount.
 * @property-read \Flint\Model\Money $overpaid_money Money collected beyond what the order is owed and still held: not refunded and not taken back by a lost dispute or bank return. Write-offs do not create overpayments, and neither does value order edits removed: an edit's unrefunded_money reports what it still owes the buyer.
 * @property-read \Flint\Model\Money|null $pending_refund_money Collected order money reserved for refunds that are still processing. It reduces what can be refunded as soon as Flint records the refund. Present when the amount is greater than zero.
 * @property-read \Flint\Model\Money $released_money Authorized money a final capture released instead of collecting, which the order no longer owes.
 * @property-read \Flint\Model\Money $removed_money Value order edits removed from the order, which it no longer owes: removed units' value plus each edit's charge_refunds[].amount_money, whether that value was refunded or applied to lines the edit added. This reduces outstanding_money without changing paid_money or refunded_money.
 * @property-read \Flint\Model\Money $settled_tip_money Portion of the collected money settled as tips.
 * @property-read \Flint\Model\Money|null $subscription_credit_refundable_money Remaining money available for an order refund while the order funds a subscription renewal or change. Excludes money reserved for the credit, exchanges, and processing refunds. Present on affected order reads, including when the amount is zero.
 */
class OrderSettlementAmounts extends \Flint\Model\SettlementAmounts
{
    protected const FIELDS = ['dispute_lost_money', 'disputed_money', 'exchange_refundable_money', 'net_collected_money', 'overpaid_money', 'pending_refund_money', 'released_money', 'removed_money', 'settled_tip_money', 'subscription_credit_refundable_money'];
    protected const TYPES = [
        'dispute_lost_money' => \Flint\Model\Money::class,
        'disputed_money' => \Flint\Model\Money::class,
        'exchange_refundable_money' => \Flint\Model\Money::class,
        'net_collected_money' => \Flint\Model\SignedMoney::class,
        'overpaid_money' => \Flint\Model\Money::class,
        'pending_refund_money' => \Flint\Model\Money::class,
        'released_money' => \Flint\Model\Money::class,
        'removed_money' => \Flint\Model\Money::class,
        'settled_tip_money' => \Flint\Model\Money::class,
        'subscription_credit_refundable_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
