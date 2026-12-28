<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $amount Amount in cents required to earn one increment of points.
 * @property-read 'USD'|string $currency Uses ISO 4217 currency codes.
 */
class BuyerLoyaltySpendEarningRuleSpendMoney extends \Flint\FlintObject
{
    protected const FIELDS = ['amount', 'currency'];
}
