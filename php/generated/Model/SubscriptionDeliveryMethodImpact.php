<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $delivery_method_id ID of the delivery method whose edit was previewed.
 * @property-read 'delivery_method_update'|string $mode Selects the delivery method update preview.
 * @property-read \Flint\Model\SubscriptionCounts $no_longer_eligible_counts Of those, the subscriptions the edit would leave unable to use the method, by status.
 * @property-read list<'eligibility_no_match'|'method_type_not_allowed'|string>|null $no_longer_eligible_reasons Distinct delivery eligibility reasons for the subscriptions in no_longer_eligible_counts. Includes method_type_not_allowed when stored items do not allow the method's type. Omitted when no reasons apply.
 * @property-read \Flint\Model\SubscriptionCounts $subscription_counts Live subscriptions that use the method now, by status.
 */
class SubscriptionDeliveryMethodImpact extends \Flint\FlintObject
{
    protected const FIELDS = ['delivery_method_id', 'mode', 'no_longer_eligible_counts', 'no_longer_eligible_reasons', 'subscription_counts'];
    protected const TYPES = [
        'no_longer_eligible_counts' => \Flint\Model\SubscriptionCounts::class,
        'subscription_counts' => \Flint\Model\SubscriptionCounts::class,
    ] + parent::TYPES;
}
