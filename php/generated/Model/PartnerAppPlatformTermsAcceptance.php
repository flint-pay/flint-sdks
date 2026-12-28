<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $accepted_at When Flint recorded the acceptance.
 * @property-read \Flint\Model\ResourceReference $accepted_by The credential that accepted: a user for a Dashboard session, or an api_key.
 * @property-read string $platform_terms_version The platform terms version accepted.
 */
class PartnerAppPlatformTermsAcceptance extends \Flint\FlintObject
{
    protected const FIELDS = ['accepted_at', 'accepted_by', 'platform_terms_version'];
    protected const TYPES = [
        'accepted_by' => \Flint\Model\ResourceReference::class,
    ] + parent::TYPES;
}
