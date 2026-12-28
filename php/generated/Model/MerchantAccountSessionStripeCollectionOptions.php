<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'currently_due'|'eventually_due'|string $fields Requirement collection breadth to pass as fields to setCollectionOptions.
 * @property-read 'omit'|'include'|string $future_requirements Whether to collect future requirements. Pass this value as futureRequirements to setCollectionOptions.
 * @property-read \Flint\Model\MerchantAccountSessionStripeRequirements|null $requirements Targeted requirement collection restriction to pass as requirements to setCollectionOptions. Omitted when collection is not targeted.
 */
class MerchantAccountSessionStripeCollectionOptions extends \Flint\FlintObject
{
    protected const FIELDS = ['fields', 'future_requirements', 'requirements'];
    protected const TYPES = [
        'requirements' => \Flint\Model\MerchantAccountSessionStripeRequirements::class,
    ] + parent::TYPES;
}
