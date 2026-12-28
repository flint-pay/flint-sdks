<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $last_fetched_at Most recent successful fetch of this URL by Flint. Updated at most once per minute.
 * @property-read string $url The registered HTTPS URL of the JSON Web Key Set Flint fetches to verify the app's client assertions.
 */
class PartnerAppCredentialJWKSURL extends \Flint\FlintObject
{
    protected const FIELDS = ['last_fetched_at', 'url'];

    /** @return array{last_fetched_at: string, url: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
