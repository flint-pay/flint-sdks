<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $billing_at_if_resumed_now Estimated next billing time if the subscriber resumes now and still has paid time left. Omitted when that estimate does not apply.
 * @property-read 'next_renewal'|string $mode The kind of subscription preview.
 * @property-read \Flint\Model\SubscriptionRenewalEstimate $renewal Estimated charge for the subscription's next renewal.
 * @property-read string $subscription_id ID of the subscription the next renewal was estimated for.
 */
class SubscriptionRenewalPreview extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_at_if_resumed_now', 'mode', 'renewal', 'subscription_id'];
    protected const TYPES = [
        'renewal' => \Flint\Model\SubscriptionRenewalEstimate::class,
    ] + parent::TYPES;
}
