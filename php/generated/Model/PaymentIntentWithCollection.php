<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\PaymentCollection|null $payment_collection Setup details your client uses to collect the buyer's payment details. Returned on both standalone and order-owned creates except card_present payments, which have no payment_collection. On GET, returned only for a standalone intent in requires_payment_method or requires_confirmation, and omitted for an intent owned by a checkout session when read with merchant credentials. Order-owned intents never include it on GET; use Order.payment_collection, whose selectable_payment_intents lists the staged payments.
 */
class PaymentIntentWithCollection extends \Flint\Model\PaymentIntent
{
    protected const FIELDS = ['payment_collection'];
    protected const TYPES = [
        'payment_collection' => \Flint\Model\PaymentCollection::class,
    ] + parent::TYPES;
}
