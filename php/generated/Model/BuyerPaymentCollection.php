<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\BuyerPaymentCollectionStripe|null $stripe Client configuration for collecting the payment through Stripe.
 */
class BuyerPaymentCollection extends \Flint\FlintObject
{
    protected const FIELDS = ['stripe'];
    protected const TYPES = [
        'stripe' => \Flint\Model\BuyerPaymentCollectionStripe::class,
    ] + parent::TYPES;
}
