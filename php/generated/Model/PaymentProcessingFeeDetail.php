<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money This component's amount, in the payment currency.
 * @property-read \Flint\Model\Money|null $basis_money The amount percent applied to, in the payment currency. Present exactly when percent is.
 * @property-read int|float|null $percent The rate this component charged, in percent. A value of 3.79 means 3.79%. The rate comes from when Flint priced the payment and can differ from your current rates. Present only when amount_money equals basis_money times the rate divided by 100, rounded half up. Fixed components and tiered rates always omit percent and basis_money. Both fields are also absent when a minimum, cap, or split concession adjusted the component's amount.
 * @property-read 'base'|'international_card'|'manual_entry'|'currency_conversion'|'fixed'|'tap_to_pay'|string $type Applied fee component: base percentage, international card, manual entry, currency conversion, fixed amount, or Tap to Pay.
 */
class PaymentProcessingFeeDetail extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'basis_money', 'percent', 'type'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'basis_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
