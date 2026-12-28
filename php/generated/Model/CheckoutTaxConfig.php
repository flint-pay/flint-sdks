<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\CheckoutTaxCalculation|null $calculation How the order Flint creates calculates tax while tax is enabled. Omitted when it follows `tax.default_calculation` from your settings, where a `provided` default means automatic. On a payment link update, send null to follow your settings again.
 * @property-read bool|null $enabled Whether Flint calculates tax on the order it creates for this checkout. Omit to use tax.default_enabled from your settings.
 */
class CheckoutTaxConfig extends \Flint\FlintObject
{
    protected const FIELDS = ['calculation', 'enabled'];
    protected const TYPES = [
        'calculation' => \Flint\Model\CheckoutTaxCalculation::class,
    ] + parent::TYPES;
}
