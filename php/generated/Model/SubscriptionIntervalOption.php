<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'daily'|'weekly'|'monthly'|'yearly'|string $billing_interval Unit of the billing period. Together with billing_interval_count it sets the period one charge covers.
 * @property-read int $billing_interval_count Number of interval units per billing period, from 1 to 365. It doesn't change the price of one delivery. With a delivery cadence, it changes how many deliveries one charge covers; without one, it doesn't change the charge.
 */
class SubscriptionIntervalOption extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_interval', 'billing_interval_count'];
}
