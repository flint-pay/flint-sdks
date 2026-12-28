<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\PaymentCollectionStripe|null $stripe Client configuration for collecting the payment through Stripe.
 */
class PaymentCollection extends \Flint\FlintObject
{
    protected const FIELDS = ['stripe'];
    protected const TYPES = [
        'stripe' => \Flint\Model\PaymentCollectionStripe::class,
    ] + parent::TYPES;
}
