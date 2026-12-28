<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'payment_disputes'|string $component Which embedded Stripe component to render.
 * @property-read string $stripe_payment_id Stripe payment reference to pass to setPayment or the React payment prop: a PaymentIntent ID for an ordinary payment, or the destination payment ID (py_) for a payment with splits. This is separate from the dispute's Flint payment_intent_id.
 */
class DisputeResponseSessionStripeComponent extends \Flint\FlintObject
{
    protected const FIELDS = ['component', 'stripe_payment_id'];
}
