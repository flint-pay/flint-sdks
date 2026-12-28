<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The payment's requested amount when it was confirmed.
 * @property-read string|null $authorization_expires_at Effective Flint capture deadline: the earlier of the provider capture deadline and any order resource guarantee. `null` when the payment has no authorization deadline.
 * @property-read 'automatic'|'manual'|string $capture_method Whether the payment collects when confirmed or holds the funds for a later capture.
 * @property-read string $email The buyer's email address used for screening: the payment's receipt email, or else the email on the payment method, in lowercase. Empty when neither is known.
 * @property-read string $last4 Last four digits of the card number, or an empty string when no card digits were recorded. Flint does not publish bank account digits here.
 * @property-read 'amex'|'discover'|'diners'|'jcb'|'mastercard'|'unionpay'|'visa'|'other'|null|string|null $payment_method_brand The card network. `null` when the payment wasn't made with a card or its recorded payment method type is unavailable.
 */
class PaymentReviewPaymentSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'authorization_expires_at', 'capture_method', 'email', 'last4', 'payment_method_brand'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
