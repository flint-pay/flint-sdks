<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\CapabilityReadiness> $capabilities Readiness of each payment and money movement capability, with its own status, requirements, and next actions.
 * @property-read string $observed_at RFC3339 timestamp.
 * @property-read \Flint\Model\ReadinessAxis $payments Readiness to accept payments.
 * @property-read \Flint\Model\ReadinessAxis $payouts Readiness to receive payouts.
 * @property-read list<\Flint\Model\ReadinessRecommendation> $recommendations Requirements the payment processor recommends but doesn't need to keep payments and payouts running. They never change readiness status. Empty when there are none. Each code appears once, with `identity_verification` first and the rest ordered by code.
 * @property-read \Flint\Model\ReadinessRequirements $requirements Account information still needed, grouped by when it is due. Each capability also lists the requirements that affect it.
 */
class MerchantReadiness extends \Flint\FlintObject
{
    protected const FIELDS = ['capabilities', 'observed_at', 'payments', 'payouts', 'recommendations', 'requirements'];
    protected const TYPES = [
        'capabilities' => [\Flint\Model\CapabilityReadiness::class],
        'payments' => \Flint\Model\ReadinessAxis::class,
        'payouts' => \Flint\Model\ReadinessAxis::class,
        'recommendations' => [\Flint\Model\ReadinessRecommendation::class],
        'requirements' => \Flint\Model\ReadinessRequirements::class,
    ] + parent::TYPES;
}
