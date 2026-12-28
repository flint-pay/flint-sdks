<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\SubscriptionTaxCalculation|null $calculation How the subscription's orders calculate tax. `null` when they use `tax.default_calculation` from your settings, where a `provided` default means automatic.
 * @property-read bool $enabled Whether the subscription's orders calculate tax.
 */
class SubscriptionTax extends \Flint\FlintObject
{
    protected const FIELDS = ['calculation', 'enabled'];
    protected const TYPES = [
        'calculation' => \Flint\Model\SubscriptionTaxCalculation::class,
    ] + parent::TYPES;
}
