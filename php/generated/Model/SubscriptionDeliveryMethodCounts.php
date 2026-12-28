<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $delivery_method_id ID of the delivery method.
 * @property-read \Flint\Model\SubscriptionCounts $subscription_counts Live subscriptions that use the method, by status.
 */
class SubscriptionDeliveryMethodCounts extends \Flint\FlintObject
{
    protected const FIELDS = ['delivery_method_id', 'subscription_counts'];
    protected const TYPES = [
        'subscription_counts' => \Flint\Model\SubscriptionCounts::class,
    ] + parent::TYPES;
}
