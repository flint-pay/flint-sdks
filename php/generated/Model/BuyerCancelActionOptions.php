<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<'too_expensive'|'missing_features'|'switched_service'|'unused'|'customer_service'|'too_complex'|'low_quality'|'other'|string> $cancellation_reasons Reasons to offer, in the store's order. Empty means do not ask. Sending a reason is always optional.
 * @property-read \Flint\Model\BuyerCancelRetentionOffer|null $retention_offer An available pause the buyer may accept instead of canceling, using POST /v1/me/subscriptions/{subscription_id}/pause. The buyer may always decline and cancel.
 * @property-read 'end_of_period'|'immediately'|'buyer_chooses'|string $timing The cancellation timing accepted by this subscription. New values may be added.
 */
class BuyerCancelActionOptions extends \Flint\FlintObject
{
    protected const FIELDS = ['cancellation_reasons', 'retention_offer', 'timing'];
    protected const TYPES = [
        'retention_offer' => \Flint\Model\BuyerCancelRetentionOffer::class,
    ] + parent::TYPES;
}
