<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'payment_method_not_saveable'|'other'|string $reason payment_method_not_saveable: the buyer paid with Apple Pay, Google Pay, a bank account, or Affirm, and checkout saves only a card typed into it; save_payment_method_types on the checkout session lists what it saves. other: a reason this API version does not name. The values can grow.
 * @property-read 'not_saved'|string $status not_saved: the payment went ahead without saving the payment method. The values can grow.
 */
class OrderPaymentAttemptPaymentMethodSave extends \Flint\FlintObject
{
    protected const FIELDS = ['reason', 'status'];
}
