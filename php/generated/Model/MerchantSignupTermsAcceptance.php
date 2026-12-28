<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $accepted_at When the owner accepted the terms.
 * @property-read string $merchant_terms_version The terms version accepted.
 */
class MerchantSignupTermsAcceptance extends \Flint\FlintObject
{
    protected const FIELDS = ['accepted_at', 'merchant_terms_version'];

    /** @return array{accepted_at: string, merchant_terms_version: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
