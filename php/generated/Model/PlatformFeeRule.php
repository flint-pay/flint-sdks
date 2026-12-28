<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\PlatformFeeRuleFixedFeeMoney|null $fixed_fee_money The fixed amount per payment.
 * @property-read \Flint\Model\PlatformFeeRuleMaximumFeeMoney|null $maximum_fee_money The maximum fee per payment, at least the fixed amount.
 * @property-read string $partner_app_id The partner app whose install set the rule.
 * @property-read int|float $percent Percent of the amount collected. Zero requires fixed_fee_money.
 */
class PlatformFeeRule extends \Flint\FlintObject
{
    protected const FIELDS = ['fixed_fee_money', 'maximum_fee_money', 'partner_app_id', 'percent'];
    protected const TYPES = [
        'fixed_fee_money' => \Flint\Model\PlatformFeeRuleFixedFeeMoney::class,
        'maximum_fee_money' => \Flint\Model\PlatformFeeRuleMaximumFeeMoney::class,
    ] + parent::TYPES;
}
