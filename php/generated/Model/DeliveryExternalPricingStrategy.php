<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $delivery_rate_callback_id ID of the delivery rate callback that supplies the price.
 * @property-read string|null $delivery_rate_callback_revision_id ID of the rate callback revision the method uses.
 * @property-read array<string, \Flint\Model\Money> $maximum_fee_currency_options Maximum delivery fee by ISO currency code. Each key must equal the Money object's currency.
 * @property-read array<string, \Flint\Model\Money> $minimum_fee_currency_options Minimum delivery fee by ISO currency code. Each key must equal the Money object's currency.
 * @property-read bool|null $preview_enabled Whether delivery previews call the rate callback. Previews call it only when this setting and the callback's `preview_enabled` setting are both `true`.
 */
class DeliveryExternalPricingStrategy extends \Flint\FlintObject
{
    protected const FIELDS = ['delivery_rate_callback_id', 'delivery_rate_callback_revision_id', 'maximum_fee_currency_options', 'minimum_fee_currency_options', 'preview_enabled'];
    protected const TYPES = [
        'maximum_fee_currency_options' => ['*' => \Flint\Model\Money::class],
        'minimum_fee_currency_options' => ['*' => \Flint\Model\Money::class],
    ] + parent::TYPES;
}
