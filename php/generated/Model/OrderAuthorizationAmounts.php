<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $authorized_money The amount authorized on the order's payments.
 * @property-read \Flint\Model\Money $capturable_money The part of the authorized amount that can still be captured.
 * @property-read string|null $expires_at Earliest effective Flint capture deadline among the order's active authorizations. Each authorization is bounded by its provider capture deadline and any resource guarantee. Omitted when no active authorization has a deadline.
 */
class OrderAuthorizationAmounts extends \Flint\FlintObject
{
    protected const FIELDS = ['authorized_money', 'capturable_money', 'expires_at'];
    protected const TYPES = [
        'authorized_money' => \Flint\Model\Money::class,
        'capturable_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
