<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money|null $credit_limit_money The most this customer's open invoice balance can reach through on-account checkout orders, in this currency. Null when the customer has no limit.
 * @property-read bool $enabled Whether this customer can place orders on account at checkouts that offer it.
 */
class CustomerOnAccount extends \Flint\FlintObject
{
    protected const FIELDS = ['credit_limit_money', 'enabled'];
    protected const TYPES = [
        'credit_limit_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
