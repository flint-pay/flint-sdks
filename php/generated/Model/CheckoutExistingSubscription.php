<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $next_billing_at When the next renewal charge is scheduled. Null when no renewal charge is scheduled.
 * @property-read 'active'|'trialing'|string $status The current status of this subscription.
 * @property-read string $subscription_id The buyer's subscription ID.
 * @property-read string|null $trial_end_at When the trial ends. Included for trialing subscriptions with a trial end date.
 */
class CheckoutExistingSubscription extends \Flint\FlintObject
{
    protected const FIELDS = ['next_billing_at', 'status', 'subscription_id', 'trial_end_at'];
}
