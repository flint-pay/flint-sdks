<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $seller_terms_url The marketplace's terms for its sellers, as an HTTPS URL of at most 2,048 characters. The consent screen links it.
 */
class PartnerAppPaymentSplits extends \Flint\FlintObject
{
    protected const FIELDS = ['seller_terms_url'];

    /** @return array{seller_terms_url: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
