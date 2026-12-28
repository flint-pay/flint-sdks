<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Estimated amount returned to this destination.
 * @property-read 'original'|'new_gift_card'|string|null $destination Where this share would go. Present on return resolution previews.
 * @property-read string $gift_card_id Original gift card. Present for gift_card_redemption tenders.
 * @property-read string|null $payment_intent_id Original payment intent. Present for payment_intent tenders.
 * @property-read 'gift_card_redemption' $tender_type Original tender that funds this share of the estimate.
 */
class RefundTenderEstimateGiftCardRedemption extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'destination', 'gift_card_id', 'payment_intent_id', 'tender_type'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
