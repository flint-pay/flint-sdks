<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\SignedMoney $amount_money Signed change to the card's balance: positive amounts add value and negative amounts remove it. balance_after_money is balance_before_money plus this amount; funding_loss_accepted records a decision and moves 0.
 * @property-read \Flint\Model\Money $balance_after_money The card's balance immediately after this transaction.
 * @property-read \Flint\Model\Money $balance_before_money The card's balance immediately before this transaction.
 * @property-read string|null $cash_out_reference Your reference for the cash you paid the buyer outside Flint. `null` when the transaction is not a cash_out.
 * @property-read string $gift_card_id Gift card whose balance this transaction changed.
 * @property-read string $gift_card_transaction_id Stable identifier of the transaction.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Older records can return their key when the creating caller is unknown.
 * @property-read int $merchant_sequence Position of this transaction among all of your gift card transactions in this environment. It increases by one with each posted transaction, and the transaction list is ordered by it.
 * @property-read string|null $order_id Order this transaction belongs to, when there is one.
 * @property-read string $posted_at When the transaction was posted to the card.
 * @property-read 'complimentary'|'balance_accidentally_decreased'|'support_issue'|'suspicious_activity'|'balance_accidentally_increased'|'customer_request'|null|string|null $reason Your adjustment reason on adjustment transactions, and customer_request on cash_out. `null` when the transaction is any other type.
 * @property-read int $sequence Position of this transaction in the card's history. It increases by one with each transaction posted to the card.
 * @property-read \Flint\Model\ResourceReference|null $source The resource that caused this transaction, such as a gift_card_load, gift_card_redemption, refund, or gift_card_funding_disposition. `null` when the cause has no public resource.
 * @property-read 'load'|'import'|'redeem'|'refund'|'refund_transfer'|'adjustment'|'cash_out'|'purchase_reversal'|'funding_loss_accepted'|'purchase_refund_recovery'|'purchase_refund_recovery_transfer'|string $transaction_type Kind of movement, such as load, redeem, refund, adjustment, or cash_out.
 */
class GiftCardTransaction extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'balance_after_money', 'balance_before_money', 'cash_out_reference', 'gift_card_id', 'gift_card_transaction_id', 'idempotency_key', 'merchant_sequence', 'order_id', 'posted_at', 'reason', 'sequence', 'source', 'transaction_type'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\SignedMoney::class,
        'balance_after_money' => \Flint\Model\Money::class,
        'balance_before_money' => \Flint\Model\Money::class,
        'source' => \Flint\Model\ResourceReference::class,
    ] + parent::TYPES;
}
