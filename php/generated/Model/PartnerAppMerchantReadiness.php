<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $blocking_requirement_count How many distinct requirements in the merchant's `readiness.requirements.currently_due` and `past_due` are open. 0 when nothing is due now. Read the merchant with a partner app token in this grant's mode for the requirement names.
 * @property-read string $observed_at When Flint last observed the merchant's account, which the statuses come from. The merchant's own `readiness.observed_at` can be later, because it also covers capability observations.
 * @property-read \Flint\Model\PartnerAppMerchantReadinessAxis $payments Whether the merchant can take payments in this environment, with the `status` and `status_reason` of `readiness.payments` on the merchant.
 * @property-read \Flint\Model\PartnerAppMerchantReadinessAxis $payouts Whether the merchant can receive payouts in this environment, with the `status` and `status_reason` of `readiness.payouts` on the merchant.
 */
class PartnerAppMerchantReadiness extends \Flint\FlintObject
{
    protected const FIELDS = ['blocking_requirement_count', 'observed_at', 'payments', 'payouts'];
    protected const TYPES = [
        'payments' => \Flint\Model\PartnerAppMerchantReadinessAxis::class,
        'payouts' => \Flint\Model\PartnerAppMerchantReadinessAxis::class,
    ] + parent::TYPES;
}
