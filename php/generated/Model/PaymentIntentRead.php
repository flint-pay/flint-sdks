<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\PaymentDisputeOutcome>|null $dispute_outcomes Disputes and bank returns recorded for this payment, oldest first. Empty when there are none. Read each entry's reversed_money for the confirmed net amount the bank finally reversed. A missing amount means it is not yet known. Treat refunds separately. The outcomes show the latest recorded state when you read the payment. They can change independently of the payment intent's version and updated_at. Payment intent event payloads omit this field. Returned to checkout session credentials.
 */
class PaymentIntentRead extends \Flint\Model\PaymentIntentWithCollection
{
    protected const FIELDS = ['dispute_outcomes'];
    protected const TYPES = [
        'dispute_outcomes' => [\Flint\Model\PaymentDisputeOutcome::class],
    ] + parent::TYPES;
}
