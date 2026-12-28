<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $payment_intent_id ID of the payment intent that needs the buyer's action.
 */
class PendingPaymentActionPaymentIntentSubject extends \Flint\FlintObject
{
    protected const FIELDS = ['payment_intent_id'];

    /** @return array{payment_intent_id: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
