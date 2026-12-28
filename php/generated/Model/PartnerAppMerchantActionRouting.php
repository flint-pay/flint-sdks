<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $expires_at When routing switches to the current merchant_action_url.
 * @property-read string $url The previous merchant action URL that Flint's merchant emails still use, and whose host code emails still show. While the app had no merchant action URL before the change, this is Flint's own page.
 */
class PartnerAppMerchantActionRouting extends \Flint\FlintObject
{
    protected const FIELDS = ['expires_at', 'url'];

    /** @return array{expires_at: string, url: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
