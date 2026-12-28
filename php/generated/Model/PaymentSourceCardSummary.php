<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'visa'|'mastercard'|'amex'|'discover'|'diners'|'jcb'|'unionpay'|'other'|string|null $brand The card network.
 * @property-read \Flint\Model\PaymentSourceCardPresentDetails|null $card_present Details of a card read on a reader, present once the card was read. Card-present cards are not saved, so payment_method_id is absent.
 * @property-read string|null $country ISO 3166-1 alpha-2 issuing country. `null` when the issuing country was not recorded, including older payments.
 * @property-read 'credit'|'debit'|'prepaid'|null|string|null $funding How the card is funded. `null` when no recognized funding type was recorded.
 * @property-read string|null $last4 Last four digits of the card number.
 * @property-read string|null $payment_method_id ID of the saved Flint payment method for this card. Absent when the card isn't saved, as with a card read on a reader.
 */
class PaymentSourceCardSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['brand', 'card_present', 'country', 'funding', 'last4', 'payment_method_id'];
    protected const TYPES = [
        'card_present' => \Flint\Model\PaymentSourceCardPresentDetails::class,
    ] + parent::TYPES;
}
