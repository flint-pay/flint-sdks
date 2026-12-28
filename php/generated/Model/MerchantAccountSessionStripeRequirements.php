<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<string> $only Stripe requirement paths to collect exclusively when effective_policy.targeting is targeted. They come from the targeted_requirements you sent or from Flint's remediation recommendation.
 */
class MerchantAccountSessionStripeRequirements extends \Flint\FlintObject
{
    protected const FIELDS = ['only'];
}
