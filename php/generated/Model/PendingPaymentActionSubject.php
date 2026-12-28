<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\PendingPaymentActionPaymentIntentSubject|null $payment_intent PaymentIntent that requires buyer authentication or card presentment. It can be a standalone intent or an order-owned payment leg.
 * @property-read \Flint\Model\PendingPaymentActionSetupPaymentSourceSubject|null $setup_payment_source Future-billing payment method setup that requires buyer authentication.
 */
class PendingPaymentActionSubject extends \Flint\FlintObject
{
    protected const FIELDS = ['payment_intent', 'setup_payment_source'];
    protected const TYPES = [
        'payment_intent' => \Flint\Model\PendingPaymentActionPaymentIntentSubject::class,
        'setup_payment_source' => \Flint\Model\PendingPaymentActionSetupPaymentSourceSubject::class,
    ] + parent::TYPES;
}
