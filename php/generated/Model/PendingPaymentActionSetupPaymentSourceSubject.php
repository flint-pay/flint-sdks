<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $payment_method_id ID of the payment method being saved, which needs the buyer's authentication first.
 */
class PendingPaymentActionSetupPaymentSourceSubject extends \Flint\FlintObject
{
    protected const FIELDS = ['payment_method_id'];

    /** @return array{payment_method_id: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
