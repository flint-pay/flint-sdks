<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool|null $can_update_delivery Whether buyers may change the shipping address and delivery method of their physical subscriptions.
 * @property-read list<'too_expensive'|'missing_features'|'switched_service'|'unused'|'customer_service'|'too_complex'|'low_quality'|'other'|string>|null $cancellation_reasons Reasons a buyer can choose from when canceling, in the order shown. A buyer must omit cancellation_reason_code when the list is empty.
 * @property-read 'end_of_period'|'buyer_chooses'|string|null $cancellation_timing When a subscription a buyer cancels ends. end_of_period: at trial_end_at while trialing, current_period_end_at while active, or next_retry_at while past_due. buyer_chooses: the buyer picks the scheduled time or right away. When no scheduled cancellation time is available, including scheduled, incomplete, paused, and past_due without next_retry_at, the buyer may send cancel_immediately: true under either policy.
 * @property-read \Flint\Model\BuyerPauseCapability|null $pause Replaced as a whole: send every field you want to keep. Whether buyers may pause, and for how long. Omit it to let buyers pause with no limit.
 * @property-read \Flint\Model\BuyerRetentionOffer|null $retention_offer Replaced as a whole: send every field you want to keep. The offer a buyer sees before canceling. The buyer can always decline it and cancel. Omit it for no offer.
 * @property-read \Flint\Model\BuyerSkipCapability|null $skip Replaced as a whole: send every field you want to keep. Whether buyers may skip renewals. Omit it to allow skipping with no consecutive limit.
 */
class BuyerCapabilities extends \Flint\FlintObject
{
    protected const FIELDS = ['can_update_delivery', 'cancellation_reasons', 'cancellation_timing', 'pause', 'retention_offer', 'skip'];
    protected const TYPES = [
        'pause' => \Flint\Model\BuyerPauseCapability::class,
        'retention_offer' => \Flint\Model\BuyerRetentionOffer::class,
        'skip' => \Flint\Model\BuyerSkipCapability::class,
    ] + parent::TYPES;
}
