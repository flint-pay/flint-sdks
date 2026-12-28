<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'promotion_apply'|string $mode The kind of subscription pricing estimate.
 * @property-read \Flint\Model\SubscriptionPromotion $promotion The promotion as it would attach to this subscription.
 * @property-read \Flint\Model\SubscriptionRenewalEstimate $renewal Estimated renewal for the promotion's first_cycle.
 * @property-read string $subscription_id ID of the subscription being previewed.
 */
class SubscriptionPromotionApplyPreview extends \Flint\FlintObject
{
    protected const FIELDS = ['mode', 'promotion', 'renewal', 'subscription_id'];
    protected const TYPES = [
        'promotion' => \Flint\Model\SubscriptionPromotion::class,
        'renewal' => \Flint\Model\SubscriptionRenewalEstimate::class,
    ] + parent::TYPES;
}
