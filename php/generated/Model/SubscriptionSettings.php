<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'flint'|'external'|string|null $default_billing_schedule_owner Who sets billing dates for a new subscription that doesn't send `billing_schedule`. Defaults to `flint`.
 * @property-read 'cancel'|'pause'|'notify_only'|string|null $dunning_end_action What happens to a subscription that Flint bills when every payment retry has failed. Defaults to `cancel`.
 * @property-read int|null $dunning_retry_days Days automatic payment retries run after a renewal fails, from 1 to 90. Defaults to 16.
 * @property-read 'cancel'|'pause'|'notify_only'|string|null $external_dunning_end_action What happens to a subscription with an external billing schedule when every payment retry has failed. Defaults to `notify_only`.
 * @property-read bool|null $send_backordered_email Whether Flint emails the buyer when a renewal waits on stock. Defaults to false.
 */
class SubscriptionSettings extends \Flint\FlintObject
{
    protected const FIELDS = ['default_billing_schedule_owner', 'dunning_end_action', 'dunning_retry_days', 'external_dunning_end_action', 'send_backordered_email'];
}
