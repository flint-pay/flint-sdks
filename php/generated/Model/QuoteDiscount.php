<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\QuoteManualDiscount|null $manual Present when the discount is a manual one, which every quote discount is today.
 * @property-read string $quote_discount_id Unique identifier for this quote discount, prefixed `qdi_`.
 */
class QuoteDiscount extends \Flint\FlintObject
{
    protected const FIELDS = ['manual', 'quote_discount_id'];
    protected const TYPES = [
        'manual' => \Flint\Model\QuoteManualDiscount::class,
    ] + parent::TYPES;
}
