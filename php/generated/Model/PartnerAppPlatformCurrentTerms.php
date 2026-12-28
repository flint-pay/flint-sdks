<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $acceptance_due_at When accepting this version becomes required. Until then an earlier accepted version keeps the platform_terms requirement met; from then the app needs this one. Absent when this version is already required.
 * @property-read string $platform_terms_version The current platform terms version. Send it as platform_terms_version to accept-platform-terms.
 * @property-read string|null $url Where Flint publishes this version's text: the Flint Platform Agreement. `null` when the version has no published text.
 */
class PartnerAppPlatformCurrentTerms extends \Flint\FlintObject
{
    protected const FIELDS = ['acceptance_due_at', 'platform_terms_version', 'url'];
}
