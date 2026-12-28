<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\SignedMoney $amount_money Signed change to the card's balance: positive amounts add value and negative amounts remove it. `funding_loss_accepted` records a decision and moves 0.
 * @property-read \Flint\Model\Money $balance_after_money The card's balance immediately after this transaction.
 * @property-read \Flint\Model\Money $balance_before_money The card's balance immediately before this transaction.
 * @property-read string $gift_card_id ID of the gift card whose balance this transaction changed.
 * @property-read string $gift_card_transaction_id Unique identifier for this gift card transaction, prefixed `gct_`.
 * @property-read string $posted_at RFC3339 timestamp.
 * @property-read int $sequence Position of this transaction in the card's history. It increases by one with each transaction posted to the card.
 * @property-read 'load'|'import'|'redeem'|'refund'|'refund_transfer'|'adjustment'|'cash_out'|'purchase_reversal'|'funding_loss_accepted'|'purchase_refund_recovery'|'purchase_refund_recovery_transfer'|string $transaction_type Kind of movement, such as load, redeem, refund, adjustment, or cash_out.
 */
class BuyerGiftCardTransaction extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'balance_after_money', 'balance_before_money', 'gift_card_id', 'gift_card_transaction_id', 'posted_at', 'sequence', 'transaction_type'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\SignedMoney::class,
        'balance_after_money' => \Flint\Model\Money::class,
        'balance_before_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
