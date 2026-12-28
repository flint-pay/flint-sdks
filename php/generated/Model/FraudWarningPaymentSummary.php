<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The payment amount.
 * @property-read string $email Email address the buyer gave for the payment.
 * @property-read string $last4 Last four digits of the card.
 * @property-read 'amex'|'discover'|'diners'|'jcb'|'mastercard'|'unionpay'|'visa'|'other'|string $payment_method_brand The card network.
 */
class FraudWarningPaymentSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'email', 'last4', 'payment_method_brand'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
