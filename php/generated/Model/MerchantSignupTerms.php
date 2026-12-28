<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $url Where the terms are published. Link to it beside the checkbox in your form.
 * @property-read string $version The terms version. Send it as `terms_acceptance.merchant_terms_version` on verify.
 */
class MerchantSignupTerms extends \Flint\FlintObject
{
    protected const FIELDS = ['url', 'version'];

    /** @return array{url: string, version: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
