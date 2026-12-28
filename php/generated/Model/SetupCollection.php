<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\SetupCollectionStripe|null $stripe Client configuration for saving a payment method through Stripe on the merchant's connected account.
 */
class SetupCollection extends \Flint\FlintObject
{
    protected const FIELDS = ['stripe'];
    protected const TYPES = [
        'stripe' => \Flint\Model\SetupCollectionStripe::class,
    ] + parent::TYPES;
}
