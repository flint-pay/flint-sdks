<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\PendingPaymentAction|null $current_payment_action Typed browser authority for this payment's current action, including an order leg. Complete it, then call the same confirm endpoint without payment_source. `null` when no buyer action is needed or Flint cannot produce the action yet. If status is requires_action and this is `null`, call confirm again without payment_source.
 */
class PaymentIntentWithAction extends \Flint\Model\PaymentIntent
{
    protected const FIELDS = ['current_payment_action'];
    protected const TYPES = [
        'current_payment_action' => \Flint\Model\PendingPaymentAction::class,
    ] + parent::TYPES;
}
